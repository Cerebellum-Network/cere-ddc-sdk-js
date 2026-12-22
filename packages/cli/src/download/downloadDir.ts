import fs from 'fs/promises';
import { DagNodeUri, DdcClient } from '@cere-ddc-sdk/ddc-client';

import { downloadFile } from './downloadFile';
import { resolveLinkPath } from './resolveLinkPath';
import { isCLIDirData } from '../upload/uploadDir';

export type DownloadDirOptions = {
  bucketId: string;
  accessToken?: string;
  correlationId?: string;
};

export const downloadDir = async (
  client: DdcClient,
  source: string,
  dest: string,
  { bucketId, accessToken, correlationId }: DownloadDirOptions,
) => {
  const dagUri = new DagNodeUri(BigInt(bucketId), source);
  const response = await client.read(dagUri, { accessToken, correlationId });

  try {
    const data = JSON.parse(response.data.toString());

    if (!isCLIDirData(data)) {
      throw new Error();
    }
  } catch (e) {
    throw new Error('The requested directory was not uploaded by the CLI.');
  }

  // Check every entry before writing anything, so a bad name leaves the destination untouched.
  const files = response.links.map((link) => ({ cid: link.cid, filePath: resolveLinkPath(dest, link.name) }));

  await fs.mkdir(dest, { recursive: true });
  const promises = files.map(({ cid, filePath }) =>
    downloadFile(client, cid, filePath, { bucketId, accessToken, correlationId }),
  );

  await Promise.all(promises);
};
