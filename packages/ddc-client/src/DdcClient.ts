import {
  DagNode,
  DagNodeResponse,
  DagNodeStoreOptions,
  DagNodeGetOptions,
  Logger,
  LoggerOptions,
  createLogger,
  bindErrorLogger,
  NodeInterface,
  createResolverNode,
  AuthTokenParams,
  AuthToken,
  OpperationRetryOptions,
  CnsRecordGetOptions,
  CnsSignerPolicy,
  CnsVerificationOptions,
  isSameAccount,
} from '@cere-ddc-sdk/ddc';
import { FileStorage, File, FileStoreOptions, FileResponse, FileReadOptions } from '@cere-ddc-sdk/file-storage';
import {
  UriSigner,
  resolveClient,
  type Signer,
  type CereClient,
  type ChainConfig,
  type AccountId,
  type BucketId,
  type BucketParams,
  type ClusterId,
  type Sendable,
} from '@cere-ddc-sdk/blockchain';

import { DagNodeUri, DdcUri, FileUri } from './DdcUri';

export type DdcClientConfig = LoggerOptions &
  CnsVerificationOptions & {
    /**
     * The blockchain to connect to: a well-known network name, a websocket RPC URL, or an
     * already-connected `CereClient`.
     */
    blockchain: ChainConfig;

    /**
     * The ID of the DDC cluster this client operates against.
     */
    clusterId: ClusterId;

    /**
     * The endpoint used for all write operations (and reads, when `cdnUrl` isn't set).
     */
    storageUrl: string;

    /**
     * The endpoint used for read operations. Falls back to `storageUrl` when omitted.
     */
    cdnUrl?: string;

    /**
     * How node operations (uploads, reads, DAG node and CNS record calls) are retried when they fail for a
     * transient, node-side reason, such as a storage node restarting or a coordinator missing its replication
     * quorum. Pass a number to set how many times to retry after the first attempt (`0` disables retries), or
     * an object for full control over the backoff. By default an operation is attempted up to five times with
     * a jittered backoff growing from about 0.5 to 4 seconds, about 7.5-11 seconds in total. Errors such as
     * access denied or invalid arguments are never retried.
     */
    retries?: number | OpperationRetryOptions;
  };

/**
 * How long bucket owners and their delegates read from the chain are trusted for CNS record checks.
 */
const CNS_SIGNERS_CACHE_TTL = 60_000;

/**
 * Caches `load` results for `CNS_SIGNERS_CACHE_TTL` so that CNS reads don't query the chain each time.
 * A failed lookup is not cached.
 */
const cacheLookup = <K, V>(load: (key: K) => Promise<V>) => {
  const cache = new Map<K, { value: Promise<V>; expiresAt: number }>();

  return (key: K) => {
    const cached = cache.get(key);

    if (cached && cached.expiresAt > Date.now()) {
      return cached.value;
    }

    const value = load(key);

    cache.set(key, { value, expiresAt: Date.now() + CNS_SIGNERS_CACHE_TTL });
    value.catch(() => {
      if (cache.get(key)?.value === value) {
        cache.delete(key);
      }
    });

    return value;
  };
};

type DepositBalanceOptions = {
  allowExtra?: boolean;
};

/**
 * `DdcClient` is a class that provides methods to interact with the DDC.
 *
 * It provides methods to manage buckets, grant access, and store and read files and DAG nodes.
 */
export class DdcClient {
  private readonly ddcNode: NodeInterface;
  private readonly client: CereClient;
  private readonly ownsClient: boolean;
  private readonly fileStorage: FileStorage;
  private readonly signer: Signer;
  private readonly logger: Logger;
  private readonly clusterId: ClusterId;

  constructor(uriOrSigner: Signer | string, config: DdcClientConfig) {
    if (!config?.clusterId) {
      throw new Error('DdcClient config is missing required "clusterId"');
    }

    if (!config?.storageUrl) {
      throw new Error('DdcClient config is missing required "storageUrl"');
    }

    // Guarded here for the same reason as the two above: without it,
    // `resolveClient(undefined)` yields no client and the first chain call
    // (createBucket/deposit/getBalance) fails with an opaque error instead.
    if (!config?.blockchain) {
      throw new Error('DdcClient config is missing required "blockchain"');
    }

    const logger = createLogger('DdcClient', config);
    const { client, ownsClient } = resolveClient(config.blockchain);

    const signer = typeof uriOrSigner === 'string' ? new UriSigner(uriOrSigner) : uriOrSigner;

    this.client = client;
    this.ownsClient = ownsClient;
    this.signer = signer;
    this.logger = logger;
    this.clusterId = config.clusterId;

    const cnsVerification: CnsVerificationOptions = {
      verifyCnsRecords: config.verifyCnsRecords,
      isTrustedCnsSigner: this.createCnsSignerPolicy(config.isTrustedCnsSigner),
    };

    this.ddcNode = createResolverNode({
      signer,
      storageUrl: config.storageUrl,
      cdnUrl: config.cdnUrl,
      retries: config.retries,
      logger,
      ...cnsVerification,
    });
    this.fileStorage = new FileStorage({
      signer,
      storageUrl: config.storageUrl,
      cdnUrl: config.cdnUrl,
      retries: config.retries,
      logger,
      ...cnsVerification,
    });

    logger.debug(config, 'DdcClient created');

    if (config.logErrors !== false) {
      bindErrorLogger(this, this.logger, [
        'getBalance',
        'depositBalance',
        'getDeposit',
        'createBucket',
        'getBucket',
        'getBucketList',
        'store',
        'read',
        'resolveName',
      ]);
    }
  }

  /**
   * Creates a new instance of the DdcClient.
   *
   * @param uriOrSigner - A Signer instance or a [substrate URI](https://polkadot.js.org/docs/keyring/start/suri).
   * @param config - Configuration options for the DdcClient. `clusterId` and `storageUrl` are required.
   *
   * @returns A promise that resolves to a new instance of the DdcClient.
   *
   * @example
   *
   * ```typescript
   * const ddcClient = await DdcClient.create('bottom drive obey lake curtain smoke basket hold race lonely fit walk//Alice', {
   *   blockchain: 'wss://devnet.cere.network',
   *   clusterId: '0x...',
   *   storageUrl: 'https://storage.example',
   *   retries: 3,
   * });
   * ```
   */
  static async create(uriOrSigner: Signer | string, config: DdcClientConfig) {
    const client = new DdcClient(uriOrSigner, config);

    return client.connect();
  }

  async connect() {
    // The papi client connects lazily on first use; nothing to await here.
    return this;
  }

  async disconnect() {
    if (this.ownsClient) {
      this.client.disconnect();
    }

    return this;
  }

  /**
   * Retrieves the current free balance of the account.
   *
   * @returns A promise that resolves to the current balance of the account.
   *
   * @example
   * ```typescript
   * const balance = await ddcClient.getBalance();
   *
   * console.log(balance);
   * ```
   * */
  async getBalance() {
    this.logger.info('Getting the account balance %s', this.signer.address);
    const balance = await this.client.chain.getAccountFreeBalance(this.signer.address);
    this.logger.info('The account (%s) balance is %s', this.signer.address, balance);

    return balance;
  }

  /**
   * Deposits a specified amount of tokens to the account for the configured cluster. The account must have enough tokens to cover the deposit.
   *
   * @param amount - The amount of tokens to deposit.
   * @param options - Additional options for the deposit.
   *
   * @returns A promise that resolves to the transaction hash of the deposit.
   *
   * @example
   *
   * ```typescript
   * const amount = 100n;
   * const txHash = await ddcClient.depositBalance(amount);
   *
   * console.log(txHash);
   * ```
   * */
  async depositBalance(amount: bigint, options: DepositBalanceOptions = {}) {
    let tx: Sendable;
    const currentDeposit =
      options.allowExtra === false
        ? undefined
        : await this.client.customers.getStackingInfo(this.clusterId, this.signer.address);

    if (currentDeposit === undefined) {
      this.logger.info('Depositing balance %s to %s for cluster %s', amount, this.signer.address, this.clusterId);
      tx = await this.client.customers.deposit(this.clusterId, amount, { from: this.signer.address });
    } else {
      this.logger.info('Depositing extra balance %s to %s for cluster %s', amount, this.signer.address, this.clusterId);
      tx = await this.client.customers.depositExtra(this.clusterId, amount, { from: this.signer.address });
    }

    return this.client.tx.send(tx, { signer: this.signer });
  }

  /**
   * Deposits a specified amount of tokens to the target address for the configured cluster.
   * This allows depositing funds on behalf of another address.
   *
   * @param targetAddress - The target address to deposit funds for.
   * @param amount - The amount of tokens to deposit.
   *
   * @returns A promise that resolves to the transaction hash of the deposit.
   *
   * @example
   *
   * ```typescript
   * const targetAddress = '5D5PhZQNJzcJXVBxwJxZcsutjKPqUPydrvpu6HeiBfMae2Qu';
   * const amount = 100n;
   * const txHash = await ddcClient.depositBalanceFor(targetAddress, amount);
   *
   * console.log(txHash);
   * ```
   * */
  async depositBalanceFor(targetAddress: AccountId, amount: bigint) {
    this.logger.info('Depositing balance %s for %s in cluster %s', amount, targetAddress, this.clusterId);
    const tx = await this.client.customers.depositFor(targetAddress, this.clusterId, amount, {
      from: this.signer.address,
    });
    return this.client.tx.send(tx, { signer: this.signer });
  }

  /**
   * Retrieves the current active deposit of the account for the configured cluster.
   *
   * @param accountId - Optional account ID. If not provided, uses the signer's address.
   *
   * @returns A promise that resolves to the current active deposit of the account.
   *
   * @example
   *
   * ```typescript
   * const deposit = await ddcClient.getDeposit();
   *
   * console.log(deposit);
   * ```
   * */
  async getDeposit(accountId?: AccountId) {
    const targetAccountId = accountId || this.signer.address;
    this.logger.info('Getting the account deposit %s for cluster %s', targetAccountId, this.clusterId);
    const info = await this.client.customers.getStackingInfo(this.clusterId, targetAccountId);
    const deposit = BigInt(info?.active || 0n);
    this.logger.info('The account (%s) deposit for cluster %s is %s', targetAccountId, this.clusterId, deposit);

    return deposit;
  }

  /**
   * Unlocks deposit funds from the account for the configured cluster.
   *
   * @param amount - The amount to unlock.
   *
   * @returns A promise that resolves to the transaction hash.
   *
   * @example
   *
   * ```typescript
   * const amount = 100n;
   * const txHash = await ddcClient.unlockDeposit(amount);
   *
   * console.log(txHash);
   * ```
   * */
  async unlockDeposit(amount: bigint) {
    this.logger.info('Unlocking deposit %s for cluster %s', amount, this.clusterId);
    const tx = await this.client.customers.unlockDeposit(this.clusterId, amount, { from: this.signer.address });
    return this.client.tx.send(tx, { signer: this.signer });
  }

  /**
   * Withdraws unlocked funds from the account for the configured cluster.
   *
   * @returns A promise that resolves to the transaction hash.
   *
   * @example
   *
   * ```typescript
   * const txHash = await ddcClient.withdrawUnlockedDeposit();
   *
   * console.log(txHash);
   * ```
   * */
  async withdrawUnlockedDeposit() {
    this.logger.info('Withdrawing unlocked deposit for cluster %s', this.clusterId);
    const tx = await this.client.customers.withdrawUnlockedDeposit(this.clusterId, { from: this.signer.address });
    return this.client.tx.send(tx, { signer: this.signer });
  }

  /**
   * Creates a new bucket on the configured cluster.
   *
   * @param params - Optional parameters for the new bucket. Defaults to an empty object.
   *                 Currently, the only parameter is `isPublic`, which defaults to `false`.
   *
   * @returns A promise that resolves to the ID of the newly created bucket.
   *
   * @example
   *
   * ```typescript
   * const bucketId: BucketId = await ddcClient.createBucket({
   *   isPublic: true,
   * });
   * ```
   */
  async createBucket(params: Partial<BucketParams> = {}) {
    this.logger.info('Creating bucket on cluster %s', this.clusterId);
    const defaultParams: BucketParams = {
      isPublic: false,
    };

    const response = await this.client.tx.send(
      this.client.customers.createBucket(this.clusterId, { ...defaultParams, ...params }),
      { signer: this.signer },
    );

    const [bucketId] = this.client.customers.extractCreatedBucketIds(response.events);
    this.logger.info('Bucket %s created in cluster %s in TX: %s', bucketId, this.clusterId, response.txHash);

    return bucketId;
  }

  /**
   * Trusts CNS records signed by the bucket's on-chain owner, a signer the caller's policy approves, or one
   * of the owner's delegates, the accounts storage nodes let act for the owner. Delegates are read last, so
   * that a signer the policy approves does not depend on that read.
   */
  private createCnsSignerPolicy(isTrustedCnsSigner?: CnsSignerPolicy): CnsSignerPolicy {
    const { customers } = this.client;
    const getBucketOwner = cacheLookup(async (bucketId: BucketId) => (await customers.getBucket(bucketId))?.ownerId);
    const getDelegates = cacheLookup((ownerId: AccountId) => customers.getDelegates(ownerId));

    return async (params) => {
      const ownerId = await getBucketOwner(params.bucketId);

      if (ownerId && isSameAccount(ownerId, params.signer)) {
        return true;
      }

      if (isTrustedCnsSigner && (await isTrustedCnsSigner(params))) {
        return true;
      }

      const delegates = ownerId ? await getDelegates(ownerId) : [];

      return delegates.some((delegate) => isSameAccount(delegate, params.signer));
    };
  }

  /**
   * Retrieves information about a specific bucket by its ID.
   *
   * @param bucketId - The ID of the bucket to retrieve.
   *
   * @returns A promise that resolves to the bucket information.
   *
   * @example
   *
   * ```typescript
   * const bucketId: BucketId = 1n;
   * const bucket = await ddcClient.getBucket(bucketId);
   *
   * console.log(bucket);
   * ```
   */
  async getBucket(bucketId: BucketId) {
    this.logger.info('Getting bucket %s', bucketId);
    const bucket = await this.client.customers.getBucket(bucketId);
    this.logger.info('Got bucket %s', bucketId);

    return bucket;
  }

  /**
   * Retrieves a list of all available buckets.
   *
   * @returns A promise that resolves to an array of buckets.
   *
   * @example
   *
   * ```typescript
   * const buckets = await ddcClient.getBucketList();
   *
   * console.log(buckets);
   * ```
   */
  async getBucketList() {
    this.logger.info('Getting bucket list');
    const list = await this.client.customers.listBuckets();
    this.logger.info('Got bucket list of lenght %s', list.length);

    return list;
  }

  /**
   * Mark existing buckets with specified bucket ids as removed.
   *
   * @param bucketIds - The IDs of the buckets to remove.
   * @returns A promise that resolves to the IDs of the removed buckets.
   *
   * @example
   *
   * ```typescript
   * const removedBucketIds = await ddcClient.removeBucket(1, 2, 3);
   * ```
   */
  async removeBuckets(...bucketIds: BucketId[]) {
    this.logger.info('Removing buckets %s', bucketIds);

    const response = await this.client.tx.send(this.client.customers.removeBuckets(...bucketIds), {
      signer: this.signer,
    });

    const removedBucketIds = this.client.customers.extractRemovedBucketIds(response.events);
    this.logger.info('Buckets %s removed in TX: %s', removedBucketIds, response.txHash);

    return removedBucketIds;
  }

  /**
   * @deprecated Use `getBucket` instead
   */
  bucketGet(bucketId: BucketId) {
    return this.getBucket(bucketId);
  }

  /**
   * @deprecated Use `getBucketList` instead
   */
  bucketList() {
    return this.getBucketList();
  }

  /**
   * Grants access to a bucket to a specific account.
   *
   * @param subject - The account ID to grant access to.
   * @param params - The parameters for the access being granted.
   *
   * @returns A new AuthToken that the subject account can use to access the bucket.
   *
   * @example
   *
   * ```typescript
   * const subject: AccountId = '0x...';
   * const authToken = await ddcClient.grantAccess(subject, {
   *   bucketId: 1n,
   *   operations: [AuthTokenOperation.GET],
   * });
   *
   * console.log(authToken.toString());
   * ```
   */
  async grantAccess(subject: AccountId, params: Omit<AuthTokenParams, 'subject'>) {
    this.logger.info('Granting access to account %s', subject);
    this.logger.debug({ params }, 'Grant access params');

    return new AuthToken({ ...params, subject }).sign(this.signer);
  }

  /**
   * Stores a file or DAG node in a specific bucket.
   *
   * @param bucketId - The ID of the bucket to store the entity in.
   * @param entity - The file or DAG node to store.
   * @param options - Optional parameters for storing the entity.
   *
   * @returns A promise that resolves to a URI for the stored entity.
   *
   * @throws Will throw an error if the `entity` argument is neither a File nor a DagNode.
   *
   * @example
   *
   * ```typescript
   * const bucketId: BucketId = 1n;
   * const fileContent = ...;
   * const file: File = new File(fileContent, { size: 1000 });
   * const fileUri = await ddcClient.store(bucketId, file);
   *
   * console.log(fileUri);
   * ```
   */
  async store(bucketId: BucketId, entity: File, options?: FileStoreOptions): Promise<FileUri>;
  async store(bucketId: BucketId, entity: DagNode, options?: DagNodeStoreOptions): Promise<DagNodeUri>;
  async store(bucketId: BucketId, entity: File | DagNode, options?: FileStoreOptions | DagNodeStoreOptions) {
    this.logger.debug({ entity, options }, 'Storing entity');

    if (File.isFile(entity)) {
      const cid = await this.fileStorage.store(bucketId, entity, options);

      return new FileUri(bucketId, cid, options);
    }

    if (DagNode.isDagNode(entity)) {
      const cid = await this.storeDagNode(bucketId, entity, options);

      return new DagNodeUri(bucketId, cid, options);
    }

    throw new Error('`entity` argument is neither File nor DagNode');
  }

  private async storeDagNode(bucketId: BucketId, node: DagNode, options?: DagNodeStoreOptions) {
    return this.ddcNode.storeDagNode(bucketId, node, options);
  }

  /**
   * Reads a file or DAG node from a specific URI.
   *
   * @param uri - The URI of the file or DAG node to read.
   * @param options - Optional parameters for reading the entity.
   *
   * @returns A promise that resolves to the file or DAG node response.
   *
   * @example
   *
   * ```typescript
   * const fileUri = new FileUri(bucketId, cid);
   * const fileResponse = await ddcClient.read(fileUri);
   * const textContent = await fileResponse.text();
   *
   * console.log(textContent);
   * ```
   */
  async read(uri: FileUri, options?: FileReadOptions): Promise<FileResponse>;
  async read(uri: DagNodeUri, options?: DagNodeGetOptions): Promise<DagNodeResponse>;
  async read(uri: DdcUri, options?: FileReadOptions | DagNodeGetOptions) {
    this.logger.debug({ uri, options }, 'Reading entity');

    if (uri.entity === 'file') {
      return this.fileStorage.read(uri.bucketId, uri.cidOrName, options as FileReadOptions);
    }

    if (uri.entity === 'dag-node') {
      return this.ddcNode.getDagNode(uri.bucketId, uri.cidOrName, options as DagNodeGetOptions);
    }

    throw new Error('`uri` argument is neither FileUri or DagNodeUri');
  }

  /**
   * Resolves a CNS name to a specific CID.
   *
   * @param bucketId - The ID of the bucket to resolve the CNS name in.
   * @param cnsName - The CNS name to resolve.
   *
   * @returns A promise that resolves to the CID of the CNS name.
   *
   * @example
   *
   * ```typescript
   * const bucketId: BucketId = 1n;
   * const cnsName = 'my-file';
   * const cid = await ddcClient.resolveName(bucketId, cnsName);
   *
   * console.log(cid);
   * ```
   */
  async resolveName(bucketId: BucketId, cnsName: string, options?: CnsRecordGetOptions) {
    return this.ddcNode.resolveName(bucketId, cnsName, options);
  }
}
