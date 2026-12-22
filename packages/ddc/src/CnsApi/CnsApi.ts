import { RpcError } from '@protobuf-ts/runtime-rpc';
import type { Signer } from '@cere-ddc-sdk/blockchain';

import { RpcTransport } from '../transports';
import { createRpcMeta as createAuthRpcMeta, AuthMetaParams, getSdkSigner } from '../auth';
import { Logger, LoggerOptions, createLogger } from '../logger';
import { GrpcStatus } from '../grpc/status';
import { createSignature, mapSignature, Signature } from '../signature';
import { CnsApiClient } from '../grpc/cns_api.client';
import { GetRequest as ProtoGetRequest, PutRequest as ProtoPutRequest, Record as ProtoRecord } from '../grpc/cns_api';
import {
  ActivityRequestType,
  createActivityRequest,
  CorrelationMetaParams,
  createRpcMeta as createCorrelationRpcMeta,
} from '../activity';
import {
  CnsRecordVerificationError,
  CnsVerificationOptions,
  createCnsSignatureMessage,
  isCnsRecordSignatureValid,
  isSameAccount,
} from './verifyCnsRecord';

export type Record = Omit<ProtoRecord, 'signature'> & {
  signature: Signature;
};

type PutRequest = Omit<ProtoPutRequest, 'record'> &
  CorrelationMetaParams &
  AuthMetaParams & {
    record: Omit<Record, 'signature'>;
  };

type GetRequest = CorrelationMetaParams &
  ProtoGetRequest &
  AuthMetaParams & {
    cacheControl?: 'no-cache';
  };

/**
 * Tells whether a node answered that the requested CNS record does not exist.
 *
 * The message is compared too, because nodes also answer `NOT_FOUND` for other reasons, such as a removed bucket.
 */
const isAbsentRecordError = (error: unknown) => {
  if (!(error instanceof RpcError)) {
    return false;
  }

  if (error.code === GrpcStatus[GrpcStatus.NOT_FOUND]) {
    return error.message === 'unknown cns record';
  }

  /**
   * TODO: Remove when all storage nodes answer `NOT_FOUND` for an absent record. Older nodes answer `no result` both
   * for an absent record and when its replicas could not be reached. Newer nodes use it only for the latter.
   */
  return error.code === GrpcStatus[GrpcStatus.UNKNOWN] && error.message === 'no result';
};

export type CnsApiOptions = LoggerOptions &
  CnsVerificationOptions & {
    signer?: Signer;

    /**
     * TODO: Remove this option in the next major version.
     *
     * @deprecated There is no acknowledgment mechanism in the CNS API anymore.
     * */
    enableAcks?: boolean;
  };

/**
 * The `CnsApi` class provides methods to interact with the DDC CNS API.
 *
 * @group Content Name System (CNS)
 * @example
 *
 * ```typescript
 * import { CnsApi, GrpcTransport } from '@cere-ddc-sdk/ddc';
 *
 * const transport = new GrpcTransport(...);
 * const cnsApi = new CnsApi(transport);
 * ```
 */
export class CnsApi {
  private logger: Logger;
  private api: CnsApiClient;

  constructor(
    transport: RpcTransport,
    private options: CnsApiOptions = {},
  ) {
    this.api = new CnsApiClient(transport);
    this.logger = createLogger('CnsApi', options);
  }

  /**
   * Stores a CNS record to DDC.
   *
   * @param request - An object that includes the token, bucket ID, and record to store.
   *
   * @returns The stored record with its signature.
   *
   * @example
   *
   * ```typescript
   * const request: PutRequest = {
   *   token: '...',
   *   bucketId: '...',
   *   record: { ... }
   * };
   *
   * const record = await cnsApi.putRecord(request);
   *
   * console.log(record); //
   * ```
   */
  async putRecord({ token, bucketId, record, correlationId }: PutRequest): Promise<Record> {
    this.logger.debug({ bucketId, record, token, correlationId }, 'Storing CNS record');

    const meta = createCorrelationRpcMeta(correlationId, createAuthRpcMeta(token));
    const { signer } = this.options;

    if (!signer) {
      throw new Error('Unnable to store CNS record. Signer required!');
    }

    /**
     * Sign with the account key itself, not the SDK's per-session key: readers can verify the account
     * against the bucket owner, but cannot verify a session key, which is random and not stored. With
     * a browser wallet this asks the wallet to sign each record.
     */
    const signature = await createSignature(signer, createCnsSignatureMessage(record));

    meta.request = await createActivityRequest(
      { bucketId, size: ProtoRecord.toBinary(record).byteLength, requestType: ActivityRequestType.STORE },
      { token, logger: this.logger, signer },
    );

    await this.api.put({ bucketId, record: { ...record, signature } }, { meta });

    this.logger.debug({ record, correlationId }, 'CNS record stored');

    return {
      ...record,
      signature: mapSignature(signature),
    };
  }

  /**
   * Retrieves a CNS record from DDC.
   *
   * @param request - An object that includes the token, bucket ID, and record name to retrieve.
   *
   * @returns The retrieved record with its signature, or `undefined` when the node has no record by that name.
   *
   * @throws `CnsRecordVerificationError` when the record is unsigned, its signature is invalid, or its
   * signer is not trusted for the bucket (see {@link CnsVerificationOptions}).
   *
   * @example
   *
   * ```typescript
   * const request: GetRequest = {
   *   token: '...',
   *   bucketId: '...',
   *   name: 'example'
   * };
   *
   * const record = await cnsApi.getRecord(getRequest);
   *
   * console.log(record);
   * ```
   */
  async getRecord({ token, name, bucketId, correlationId, cacheControl }: GetRequest): Promise<Record | undefined> {
    this.logger.debug({ name, bucketId, token, correlationId, cacheControl }, 'Retrieving CNS record');

    let record: ProtoRecord | undefined;
    const meta = createCorrelationRpcMeta(correlationId, createAuthRpcMeta(token));

    if (cacheControl) {
      meta['cache-control'] = cacheControl;
    }

    if (this.options.signer) {
      meta.request = await createActivityRequest(
        { bucketId, requestType: ActivityRequestType.GET },
        { token, logger: this.logger, signer: this.options.signer },
      );
    }

    try {
      const { response } = await this.api.get({ name, bucketId }, { meta });

      record = response.record;
    } catch (error) {
      if (!isAbsentRecordError(error)) {
        throw error;
      }
    }

    if (!record) {
      this.logger.debug({ name, bucketId, correlationId }, 'CNS record not found');

      return undefined;
    }

    if (this.options.verifyCnsRecords === false) {
      if (!record.signature) {
        return undefined;
      }
    } else {
      await this.verifyRecord(bucketId, name, record);
    }

    this.logger.debug({ record, correlationId }, 'CNS record retrieved');

    return {
      ...record,
      signature: mapSignature(record.signature!),
      cid: new Uint8Array(record.cid),
    };
  }

  /**
   * Throws unless the record is validly signed by a key trusted for the bucket. A node can sign
   * a record with any key, so a valid signature alone proves nothing about who wrote it.
   */
  private async verifyRecord(bucketId: bigint, name: string, record: ProtoRecord) {
    const fail = (reason: string): never => {
      throw new CnsRecordVerificationError(
        `CNS record "${name}" in bucket ${bucketId} was rejected: ${reason}`,
        bucketId,
        name,
      );
    };

    if (record.name !== name) {
      fail(`the node returned a record for name "${record.name}"`);
    }

    if (!record.signature) {
      fail('it is not signed');
    }

    if (!isCnsRecordSignatureValid(record)) {
      fail('its signature is invalid');
    }

    const signer = mapSignature(record.signature!).signer;

    if (!(await this.isTrustedSigner(bucketId, name, signer))) {
      fail(`its signer ${signer} is not trusted for this bucket`);
    }
  }

  private async isTrustedSigner(bucketId: bigint, name: string, signer: string) {
    const { signer: ownSigner, isTrustedCnsSigner } = this.options;

    if (ownSigner) {
      await ownSigner.isReady();

      if (isSameAccount(ownSigner.address, signer) || getSdkSigner(ownSigner, signer)) {
        return true;
      }
    }

    return isTrustedCnsSigner ? isTrustedCnsSigner({ bucketId, name, signer }) : false;
  }
}
