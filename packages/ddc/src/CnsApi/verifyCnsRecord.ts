import { ed25519, sr25519 } from '@polkadot-labs/hdkd-helpers';
import { decodeAddress, type BucketId } from '@cere-ddc-sdk/blockchain';

import { Record as ProtoRecord } from '../grpc/cns_api';
import { Signature_Algorithm as SigAlg } from '../grpc/common/signature';

/**
 * Decides whether a CNS record signer may publish names in a bucket.
 *
 * `signer` is the SS58 address of the key that signed the record. Return `true` only for keys
 * you trust to write the bucket's names, such as accounts the owner gave an access token.
 *
 * @group Content Name System (CNS)
 */
export type CnsSignerPolicy = (params: {
  bucketId: BucketId;
  name: string;
  signer: string;
}) => boolean | Promise<boolean>;

export type CnsVerificationOptions = {
  /**
   * Whether CNS records read from a node are checked before they are used. Defaults to `true`.
   *
   * When on, a record is accepted only if its signature is valid and its signer is either the
   * SDK's own signer or approved by `isTrustedCnsSigner`; otherwise the read throws a
   * `CnsRecordVerificationError`. Set it to `false` only to read records written by keys you
   * cannot list yet; the node serving them is then trusted to map names to the right CIDs.
   *
   * What the check does not cover yet: a record signs only its CID, name and TTL. A node can
   * therefore still serve an older record for the same name, or a record the same signer wrote
   * under that name in another bucket. Binding the bucket and a version into the signed record
   * needs a storage node change and is planned.
   */
  verifyCnsRecords?: boolean;

  /**
   * Approves CNS record signers other than the SDK's own signer. `DdcClient` also
   * approves the bucket owner and the owner's delegates (on-chain proxies of type `Any` or
   * `NonTransfer`), both read from the chain. It asks this policy about every signer but the owner.
   */
  isTrustedCnsSigner?: CnsSignerPolicy;
};

/**
 * Thrown when a CNS record read from a node is unsigned, carries an invalid signature, or is
 * signed by a key that is not trusted for the bucket.
 *
 * @group Content Name System (CNS)
 */
export class CnsRecordVerificationError extends Error {
  constructor(
    message: string,
    readonly bucketId: BucketId,
    readonly recordName: string,
  ) {
    super(message);
    this.name = 'CnsRecordVerificationError';
  }
}

const textEncoder = new TextEncoder();

const concatBytes = (...parts: Uint8Array[]) => {
  const result = new Uint8Array(parts.reduce((size, part) => size + part.length, 0));
  let offset = 0;

  for (const part of parts) {
    result.set(part, offset);
    offset += part.length;
  }

  return result;
};

/**
 * The bytes a CNS record signature covers: the protobuf encoding of the record without its
 * `signature` field. `CnsApi.putRecord` signs exactly these bytes.
 */
export const createCnsSignatureMessage = (record: Omit<ProtoRecord, 'signature'>) =>
  ProtoRecord.toBinary(ProtoRecord.create({ cid: record.cid, name: record.name, ttl: record.ttl }));

/**
 * Checks a CNS record's signature cryptographically.
 *
 * Storage nodes accept a signature over either the raw message or the message wrapped in
 * `<Bytes>…</Bytes>` (the form browser wallet extensions sign), so both are accepted here too.
 */
export const isCnsRecordSignatureValid = (record: ProtoRecord) => {
  const { signature } = record;

  if (!signature?.signer.length || !signature.value.length) {
    return false;
  }

  const curve =
    signature.algorithm === SigAlg.ED_25519 ? ed25519 : signature.algorithm === SigAlg.SR_25519 ? sr25519 : undefined;

  if (!curve) {
    return false;
  }

  const message = createCnsSignatureMessage(record);
  const wrappedMessage = concatBytes(textEncoder.encode('<Bytes>'), message, textEncoder.encode('</Bytes>'));

  return [message, wrappedMessage].some((candidate) => {
    try {
      return curve.verify(signature.value, candidate, signature.signer);
    } catch {
      return false; // Malformed key or signature bytes
    }
  });
};

const toHex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

/**
 * Tells whether two SS58 addresses name the same public key, whatever their network prefix.
 */
export const isSameAccount = (a: string, b: string) => {
  try {
    return toHex(decodeAddress(a)) === toHex(decodeAddress(b));
  } catch {
    return false;
  }
};
