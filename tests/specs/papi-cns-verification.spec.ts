import {
  UriSigner,
  Web3Signer,
  StorageNodeMode,
  createRandomSigner,
  encodeAddress,
  type Signer,
} from '@cere-ddc-sdk/blockchain';
import {
  Cid,
  CnsApi,
  CnsRecord,
  CnsRecordVerificationError,
  StorageNode,
  type CnsSignerPolicy,
} from '@cere-ddc-sdk/ddc';
import { DdcClient, CnsRecordVerificationError as ClientCnsRecordVerificationError } from '@cere-ddc-sdk/ddc-client';

// Offline unit tests: the CNS gRPC client inside `CnsApi` is replaced with a stub that plays
// the storage node, so every record a test returns is one a (possibly malicious) node could serve.

const OWNER_SEED = 'bottom drive obey lake curtain smoke basket hold race lonely fit walk';
const BUCKET_ID = 7n;
const NAME = 'site-root';
const CID = new Uint8Array([1, 85, 18, 32, ...new Array(32).fill(7)]);
const OTHER_CID = new Uint8Array([1, 85, 18, 32, ...new Array(32).fill(9)]);

const SR_25519 = 1;
const ED_25519 = 0;

type WireRecord = {
  cid: Uint8Array;
  name: string;
  ttl?: number;
  signature?: { algorithm: number; signer: Uint8Array; value: Uint8Array };
};

// Protobuf encoding of `cns.Record` without its signature (field 2 = cid, 3 = name), written by
// hand so the test does not reuse the code under test to build the signed bytes.
const encodeUnsignedRecord = ({ cid, name }: { cid: Uint8Array; name: string }) => {
  const nameBytes = new TextEncoder().encode(name);

  return new Uint8Array([0x12, cid.length, ...cid, 0x1a, nameBytes.length, ...nameBytes]);
};

const signRecord = async (signer: Signer, record: { cid: Uint8Array; name: string }, wrap = false) => {
  await signer.isReady();

  let message = encodeUnsignedRecord(record);

  if (wrap) {
    const encoder = new TextEncoder();
    message = new Uint8Array([...encoder.encode('<Bytes>'), ...message, ...encoder.encode('</Bytes>')]);
  }

  const value = await signer.sign(message);

  return {
    ...record,
    signature: { algorithm: signer.type === 'ed25519' ? ED_25519 : SR_25519, signer: signer.publicKey, value },
  };
};

const createCnsApi = (record: WireRecord | undefined, options: ConstructorParameters<typeof CnsApi>[1] = {}) => {
  const cnsApi = new CnsApi({} as any, options);

  (cnsApi as any).api = {
    get: async () => ({ response: { record } }),
  };

  return cnsApi;
};

const ownerOnly =
  (owner: Signer): CnsSignerPolicy =>
  ({ signer }) =>
    signer === owner.address;

const getRecord = (cnsApi: CnsApi, name = NAME) => cnsApi.getRecord({ bucketId: BUCKET_ID, name });

describe('CNS record verification (unit, offline)', () => {
  const owner = new UriSigner(OWNER_SEED);
  const stranger = createRandomSigner();

  it('accepts a record signed by the bucket owner', async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME });
    const result = await getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(owner) }));

    expect(result?.cid).toEqual(CID);
    expect(result?.signature.signer).toBe(owner.address);
  });

  it('accepts an ed25519 owner signature', async () => {
    const edOwner = new UriSigner(OWNER_SEED, { type: 'ed25519' });
    const record = await signRecord(edOwner, { cid: CID, name: NAME });

    await expect(getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(edOwner) }))).resolves.toBeDefined();
  });

  it('accepts an owner signature over the <Bytes>-wrapped message, as storage nodes do', async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME }, true);

    await expect(getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(owner) }))).resolves.toBeDefined();
  });

  it('rejects a forged signature that claims the owner as signer', async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME });
    const forged = { ...record, signature: { ...record.signature, value: new Uint8Array(64).fill(1) } };

    await expect(getRecord(createCnsApi(forged, { isTrustedCnsSigner: ownerOnly(owner) }))).rejects.toThrow(
      /signature is invalid/,
    );
  });

  it('rejects a valid signature from a key that is not the owner', async () => {
    const record = await signRecord(stranger, { cid: OTHER_CID, name: NAME });

    await expect(getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(owner) }))).rejects.toThrow(
      CnsRecordVerificationError,
    );
    await expect(getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(owner) }))).rejects.toThrow(
      /not trusted/,
    );
  });

  it('rejects an owner-signed record whose cid was tampered with', async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME });
    const tampered = { ...record, cid: OTHER_CID };

    await expect(getRecord(createCnsApi(tampered, { isTrustedCnsSigner: ownerOnly(owner) }))).rejects.toThrow(
      /signature is invalid/,
    );
  });

  it('rejects an owner-signed record served for a different name', async () => {
    const record = await signRecord(owner, { cid: OTHER_CID, name: 'old-root' });

    await expect(getRecord(createCnsApi(record, { isTrustedCnsSigner: ownerOnly(owner) }))).rejects.toThrow(
      /returned a record for name "old-root"/,
    );
  });

  it('rejects an unsigned record instead of reporting it as not found', async () => {
    await expect(getRecord(createCnsApi({ cid: CID, name: NAME }))).rejects.toThrow(/not signed/);
  });

  it('rejects every signer when no policy is configured and the SDK has no signer', async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME });

    await expect(getRecord(createCnsApi(record))).rejects.toThrow(/not trusted/);
  });

  it("trusts the SDK's own signer without a policy", async () => {
    const record = await signRecord(owner, { cid: CID, name: NAME });

    await expect(getRecord(createCnsApi(record, { signer: owner }))).resolves.toBeDefined();
  });

  it('still returns undefined when the node has no record', async () => {
    await expect(getRecord(createCnsApi(undefined, { isTrustedCnsSigner: ownerOnly(owner) }))).resolves.toBeUndefined();
  });

  it('returns records unchecked when verifyCnsRecords is false', async () => {
    const record = await signRecord(stranger, { cid: OTHER_CID, name: NAME });
    const result = await getRecord(createCnsApi(record, { verifyCnsRecords: false }));

    expect(result?.cid).toEqual(OTHER_CID);
  });

  it('verifies the signature putRecord produces', async () => {
    let stored: WireRecord | undefined;
    const writer = createCnsApi(undefined, { signer: owner });

    (writer as any).api.put = async ({ record }: { record: WireRecord }) => {
      stored = record;
    };

    await writer.putRecord({ bucketId: BUCKET_ID, record: { cid: CID, name: NAME } });

    expect(stored?.signature).toBeDefined();
    await expect(getRecord(createCnsApi(stored, { isTrustedCnsSigner: ownerOnly(owner) }))).resolves.toBeDefined();
  });
});

describe('DdcClient CNS signer policy (unit, offline)', () => {
  const owner = new UriSigner(OWNER_SEED);
  const stranger = createRandomSigner();
  const clusterId = '0x0000000000000000000000000000000000000000000000000000000000000000';

  const ownerBucket = async (bucketId: bigint) => ({ bucketId, ownerId: owner.address, clusterId, isPublic: true });

  const createClient = (
    isTrustedCnsSigner?: CnsSignerPolicy,
    getBucket: (bucketId: bigint) => Promise<any> = ownerBucket,
    getDelegates: (ownerId: string) => Promise<string[]> = async () => [],
  ) => {
    const chain = { customers: { getBucket, getDelegates } };

    return new DdcClient(createRandomSigner(), {
      blockchain: chain as any,
      clusterId,
      storageUrl: 'https://storage.example',
      isTrustedCnsSigner,
    });
  };

  // The policy DdcClient actually wired into the CNS read path.
  const cnsReadPolicy = async (client: DdcClient): Promise<CnsSignerPolicy> => {
    const node: StorageNode = await (client as any).ddcNode.resolver.getNode('read-cns-record', BUCKET_ID);

    return (node as any).cnsApi.options.isTrustedCnsSigner;
  };

  it('trusts the on-chain bucket owner on the CNS read path', async () => {
    await owner.isReady();
    const policy = await cnsReadPolicy(createClient());

    await expect(policy({ bucketId: BUCKET_ID, name: NAME, signer: owner.address })).resolves.toBe(true);
  });

  it("rejects other keys unless the caller's policy approves them", async () => {
    await stranger.isReady();
    const params = { bucketId: BUCKET_ID, name: NAME, signer: stranger.address };

    await expect((await cnsReadPolicy(createClient()))(params)).resolves.toBe(false);
    await expect(
      (await cnsReadPolicy(createClient(({ signer }) => signer === stranger.address)))(params),
    ).resolves.toBe(true);
  });

  it("trusts the bucket owner's on-chain delegates", async () => {
    await Promise.all([owner.isReady(), stranger.isReady()]);
    const requested: string[] = [];
    // The chain may answer with a different SS58 prefix than the one the policy is asked about.
    const getDelegates = async (ownerId: string) => {
      requested.push(ownerId);

      return [encodeAddress(stranger.publicKey, 42)];
    };
    const policy = await cnsReadPolicy(createClient(undefined, ownerBucket, getDelegates));

    await expect(policy({ bucketId: BUCKET_ID, name: NAME, signer: stranger.address })).resolves.toBe(true);
    expect(requested).toEqual([owner.address]);
  });

  it('does not look up delegates of a bucket that does not exist', async () => {
    await stranger.isReady();
    const getDelegates = async () => {
      throw new Error('must not be called');
    };
    const policy = await cnsReadPolicy(createClient(undefined, async () => undefined, getDelegates));

    await expect(policy({ bucketId: BUCKET_ID, name: NAME, signer: stranger.address })).resolves.toBe(false);
  });

  it('looks up delegates once, only for signers other than the owner, and retries a failed lookup', async () => {
    await Promise.all([owner.isReady(), stranger.isReady()]);
    let lookups = 0;
    const getDelegates = async () => {
      lookups += 1;

      if (lookups === 1) {
        throw new Error('RPC down');
      }

      return [stranger.address];
    };
    const policy = await cnsReadPolicy(createClient(undefined, ownerBucket, getDelegates));
    const params = { bucketId: BUCKET_ID, name: NAME, signer: stranger.address };

    await expect(policy({ ...params, signer: owner.address })).resolves.toBe(true);
    expect(lookups).toBe(0);

    await expect(policy(params)).rejects.toThrow('RPC down');

    for (let i = 0; i < 5; i++) {
      await expect(policy(params)).resolves.toBe(true);
    }

    expect(lookups).toBe(2);
  });

  it('does not need the delegates to trust a signer the app approved', async () => {
    await stranger.isReady();
    const getDelegates = async () => {
      throw new Error('must not be called');
    };
    const policy = await cnsReadPolicy(createClient(() => true, ownerBucket, getDelegates));

    await expect(policy({ bucketId: BUCKET_ID, name: NAME, signer: stranger.address })).resolves.toBe(true);
  });

  it('notices an added and a removed delegate after a minute', async () => {
    await stranger.isReady();
    let now = Date.now();
    let delegates: string[] = [];
    const realNow = Date.now;
    Date.now = () => now;

    try {
      const policy = await cnsReadPolicy(createClient(undefined, ownerBucket, async () => delegates));
      const params = { bucketId: BUCKET_ID, name: NAME, signer: stranger.address };

      await expect(policy(params)).resolves.toBe(false);

      delegates = [stranger.address];
      now += 59_000;
      await expect(policy(params)).resolves.toBe(false);
      now += 1_000;
      await expect(policy(params)).resolves.toBe(true);

      delegates = [];
      now += 60_000;
      await expect(policy(params)).resolves.toBe(false);
    } finally {
      Date.now = realNow;
    }
  });

  it('resolves a name signed by a delegate, and rejects it when the signer is not one', async () => {
    const record = await signRecord(stranger, { cid: CID, name: NAME });

    const resolveName = (delegates: string[]) => {
      const client = createClient(undefined, ownerBucket, async () => delegates);
      const { resolver } = (client as any).ddcNode;
      const getNode = resolver.getNode.bind(resolver);

      resolver.getNode = async (...args: unknown[]) => {
        const node = await getNode(...args);
        node.cnsApi.api = { get: async () => ({ response: { record } }) };

        return node;
      };

      return client.resolveName(BUCKET_ID, NAME);
    };

    expect((await resolveName([stranger.address])).toString()).toBe(new Cid(CID).toString());
    await expect(resolveName([])).rejects.toThrow(CnsRecordVerificationError);
  });

  it('keeps verification on by default', async () => {
    const node: StorageNode = await (createClient() as any).ddcNode.resolver.getNode('read-cns-record', BUCKET_ID);

    expect((node as any).cnsApi.options.verifyCnsRecords).not.toBe(false);
  });

  it('looks up a bucket owner once, not on every CNS read', async () => {
    await owner.isReady();
    let lookups = 0;
    const getBucket = (bucketId: bigint) => {
      lookups += 1;

      return ownerBucket(bucketId);
    };
    const policy = await cnsReadPolicy(createClient(undefined, getBucket));

    for (let i = 0; i < 5; i++) {
      await expect(policy({ bucketId: BUCKET_ID, name: NAME, signer: owner.address })).resolves.toBe(true);
    }

    expect(lookups).toBe(1);
  });

  it('does not cache a failed owner lookup', async () => {
    await owner.isReady();
    let lookups = 0;
    const getBucket = async (bucketId: bigint) => {
      lookups += 1;

      if (lookups === 1) {
        throw new Error('RPC down');
      }

      return ownerBucket(bucketId);
    };
    const policy = await cnsReadPolicy(createClient(undefined, getBucket));
    const params = { bucketId: BUCKET_ID, name: NAME, signer: owner.address };

    await expect(policy(params)).rejects.toThrow('RPC down');
    await expect(policy(params)).resolves.toBe(true);
  });

  it('exports CnsRecordVerificationError from ddc-client', () => {
    expect(ClientCnsRecordVerificationError).toBe(CnsRecordVerificationError);
  });
});

describe('CNS records written through a browser wallet (unit, offline)', () => {
  const owner = new UriSigner(OWNER_SEED);

  // A browser extension account. Like polkadot-js, it signs data wrapped in <Bytes>…</Bytes>.
  const createWalletSigner = async () => {
    await owner.isReady();
    const encoder = new TextEncoder();
    const polkadotSigner = {
      publicKey: owner.publicKey,
      signBytes: (bytes: Uint8Array) =>
        owner.sign(new Uint8Array([...encoder.encode('<Bytes>'), ...bytes, ...encoder.encode('</Bytes>')])),
    };

    return new Web3Signer({ address: owner.address, type: 'sr25519', polkadotSigner } as any);
  };

  it('signs with the wallet account, so the owner can still read the name after a page reload', async () => {
    const wallet = await createWalletSigner();
    const node = new StorageNode(wallet, {
      mode: StorageNodeMode.Full,
      url: 'https://storage.example',
      grpcUrl: 'https://storage.example',
      httpUrl: 'https://storage.example',
    });
    let stored: WireRecord | undefined;

    (node as any).cnsApi.api.put = async ({ record }: { record: WireRecord }) => {
      stored = record;
    };

    await node.storeCnsRecord(BUCKET_ID, new CnsRecord(new Cid(CID).toString(), NAME));

    expect(encodeAddress(stored!.signature!.signer)).toBe(encodeAddress(owner.address));

    const reloaded = await createWalletSigner();

    await expect(getRecord(createCnsApi(stored, { signer: reloaded }))).resolves.toBeDefined();
  });
});
