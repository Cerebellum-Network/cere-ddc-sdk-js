import { blake3 } from 'hash-wasm';
import { FileApi } from '@cere-ddc-sdk/ddc';

// Offline: the gRPC client inside `FileApi` is replaced with a stub that plays the storage node,
// so every response here is one a (possibly malicious) node could send.

const CONTENT = new TextEncoder().encode('the original file content');
const MODIFIED = new TextEncoder().encode('the modified file content!');

const rawPieceCid = async (content: Uint8Array) => {
  const hash = Buffer.from(await blake3(content), 'hex');

  return new Uint8Array([1, 2, 0x1e, 0x20, ...hash]); // version, raw-piece, BLAKE3 multihash, 32-byte digest
};

type NodeMessage = { oneofKind: 'data'; data: Uint8Array } | { oneofKind: 'proof'; proof: { proof: Uint8Array[] } };

const createFileApi = (messages: NodeMessage[], authenticate: boolean) => {
  const fileApi = new FileApi({} as any, { authenticate });

  (fileApi as any).api = {
    getFile: () => ({
      headers: Promise.resolve({}),
      requests: { send: async () => {}, complete: async () => {} },
      responses: (async function* () {
        for (const body of messages) {
          yield { body };
        }
      })(),
    }),
  };

  return fileApi;
};

const readAll = async (stream: AsyncIterable<Uint8Array>) => {
  const chunks: Uint8Array[] = [];

  for await (const chunk of stream) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks).toString();
};

const read = async (
  messages: NodeMessage[],
  { authenticate = true, range }: { authenticate?: boolean; range?: any } = {},
) => {
  const cid = await rawPieceCid(CONTENT);
  const stream = await createFileApi(messages, authenticate).getFile({ bucketId: 1n, cid, range });

  return readAll(stream);
};

const proof = (bytes: number[][]): NodeMessage => ({
  oneofKind: 'proof',
  proof: { proof: bytes.map((b) => new Uint8Array(b)) },
});

describe('File read validation (unit, offline)', () => {
  it('accepts the original content', async () => {
    await expect(read([{ oneofKind: 'data', data: CONTENT }])).resolves.toBe(Buffer.from(CONTENT).toString());
  });

  it('accepts the original content sent with a proof', async () => {
    await expect(read([proof([[1, 2, 3]]), { oneofKind: 'data', data: CONTENT }])).resolves.toBeDefined();
  });

  it('rejects modified content', async () => {
    await expect(read([{ oneofKind: 'data', data: MODIFIED }])).rejects.toThrow(/hash does not match/);
  });

  it('rejects modified content sent with a non-empty proof', async () => {
    await expect(read([proof([[1, 2, 3]]), { oneofKind: 'data', data: MODIFIED }])).rejects.toThrow(
      /hash does not match/,
    );
  });

  it('rejects modified content sent with a proof of one empty element', async () => {
    await expect(read([proof([[]]), { oneofKind: 'data', data: MODIFIED }])).rejects.toThrow(/hash does not match/);
  });

  it('does not check content when authenticate is off', async () => {
    await expect(read([{ oneofKind: 'data', data: MODIFIED }], { authenticate: false })).resolves.toBe(
      Buffer.from(MODIFIED).toString(),
    );
  });

  it('does not check range reads (documented: they are unverified)', async () => {
    await expect(
      read([proof([[1]]), { oneofKind: 'data', data: MODIFIED.slice(0, 5) }], { range: { start: 0, end: 4 } }),
    ).resolves.toBe(Buffer.from(MODIFIED.slice(0, 5)).toString());
  });
});
