import { CnsApi, NodeError } from '@cere-ddc-sdk/ddc';

type CnsApiTransport = ConstructorParameters<typeof CnsApi>[0];

/**
 * A `CnsApi` whose node answers every call with the given status.
 */
const createFailingCnsApi = (code: string, message: string) => {
  const transport = {
    mergeOptions: (options: object = {}) => options,
    unary: () => Promise.reject(new NodeError(message, code)),
  };

  return new CnsApi(transport as unknown as CnsApiTransport, { logLevel: 'silent' });
};

const getRecord = (code: string, message: string) =>
  createFailingCnsApi(code, message).getRecord({ bucketId: 1n, name: 'absent-name' });

describe('CNS lookup of an absent name', () => {
  it('returns undefined when the node says that no replica holds the name', async () => {
    await expect(getRecord('NOT_FOUND', 'unknown cns record')).resolves.toBeUndefined();
  });

  it('returns undefined for the answer of nodes that predate the NOT_FOUND status', async () => {
    await expect(getRecord('UNKNOWN', 'no result')).resolves.toBeUndefined();
  });

  it.each([
    ['NOT_FOUND', 'bucket is not found'],
    ['NOT_FOUND', 'Key not found'],
    ['UNKNOWN', 'unknown cns record'],
    ['UNKNOWN', 'something else'],
    ['UNAVAILABLE', 'no result'],
    ['PERMISSION_DENIED', 'access denied'],
  ])('throws on %s "%s"', async (code, message) => {
    await expect(getRecord(code, message)).rejects.toMatchObject({ code, message });
  });
});
