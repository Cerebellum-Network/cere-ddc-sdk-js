import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { DagNodeUri } from '@cere-ddc-sdk/ddc-client';

import { downloadDir } from '../../packages/cli/src/download/downloadDir';
import { resolveLinkPath } from '../../packages/cli/src/download/resolveLinkPath';

// Offline: a stub client plays the storage node, serving a CLI directory whose entry names the
// uploader chose.
const createClient = (names: string[]) =>
  ({
    read: async (uri: unknown) => {
      if (uri instanceof DagNodeUri) {
        return {
          data: Buffer.from(JSON.stringify({ isCLIDir: true, updateTime: new Date().toISOString() })),
          links: names.map((name, index) => ({ cid: `cid-${index}`, size: 4, name })),
        };
      }

      return { body: new Response('data').body };
    },
  }) as any;

describe('CLI directory download (unit, offline)', () => {
  let root: string;
  let dest: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'ddc-cli-download-'));
    dest = path.join(root, 'dest');
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  const exists = (filePath: string) =>
    fs.stat(filePath).then(
      () => true,
      () => false,
    );

  const download = (names: string[]) => downloadDir(createClient(names), 'dir-cid', dest, { bucketId: '1' });

  it('writes plain and nested names inside the destination', async () => {
    await download(['a.txt', 'sub/b.txt', 'sub/deeper/c.txt']);

    await expect(fs.readFile(path.join(dest, 'a.txt'), 'utf8')).resolves.toBe('data');
    await expect(fs.readFile(path.join(dest, 'sub/b.txt'), 'utf8')).resolves.toBe('data');
    await expect(fs.readFile(path.join(dest, 'sub/deeper/c.txt'), 'utf8')).resolves.toBe('data');
  });

  it.each(['../outside.txt', 'sub/../../outside.txt', '..'])('refuses %s and writes nothing at all', async (name) => {
    await expect(download(['a.txt', name])).rejects.toThrow(/outside the destination|not a relative path/);

    expect(await exists(path.join(root, 'outside.txt'))).toBe(false);
    expect(await exists(path.join(dest, 'a.txt'))).toBe(false);
  });

  it('refuses an absolute name', async () => {
    const target = path.join(root, 'absolute.txt');

    await expect(download([target])).rejects.toThrow(/not a relative path/);
    expect(await exists(target)).toBe(false);
  });

  it('resolveLinkPath allows names that only look like parent references', () => {
    expect(resolveLinkPath('/d', '..data')).toBe(path.resolve('/d', '..data'));
    expect(resolveLinkPath('/d', 'sub/../a.txt')).toBe(path.resolve('/d', 'a.txt'));
  });

  it.each(['', '.', 'C:\\Windows\\x', '\\\\host\\share\\x', 'a\0b'])('resolveLinkPath refuses %j', (name) => {
    expect(() => resolveLinkPath('/d', name)).toThrow(/Refusing/);
  });
});
