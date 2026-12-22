import { GetFileResponse_Proof } from '../grpc/file_api';
import type { ReadFileRange } from '../FileApi';
import { CidValidator, CidValidatorOptions } from './CidValidator';

export type FileValidatorOptions = CidValidatorOptions & {
  range?: ReadFileRange;
};

/**
 * Checks file content read from a node against the file's CID.
 *
 * A full read is hashed and compared with the CID. A range read is not checked: its bytes cannot be
 * hashed against the CID without verifying the node's Merkle proof, which is not implemented yet.
 */
export class FileValidator extends CidValidator {
  private range?: ReadFileRange;

  constructor(cid: Uint8Array, { range, ...options }: FileValidatorOptions = {}) {
    super(cid, options);

    this.range = range;
  }

  /**
   * Accepts the node's Merkle proof without verifying it. A proof never replaces the content hash
   * comparison, so an unverified proof cannot make modified content pass.
   *
   * TODO: Verify the proof, so that range reads can be checked too.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async prove(_proof: GetFileResponse_Proof) {}

  async validate() {
    if (!this.enable) {
      return;
    }

    if (this.range) {
      this.logger?.warn('Range read content is not verified against its CID');

      return;
    }

    await super.validate();
  }
}
