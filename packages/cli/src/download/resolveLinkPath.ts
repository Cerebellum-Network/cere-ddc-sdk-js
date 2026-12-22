import path from 'path';

/**
 * Returns where a directory link should be written: `name` resolved inside `dest`.
 *
 * Link names come from the stored DAG node, so whoever uploaded the directory chose them. A name
 * that is empty, absolute, or resolves to `dest` itself or outside it is refused.
 */
export const resolveLinkPath = (dest: string, name: string) => {
  const isAbsolute = path.isAbsolute(name) || path.win32.isAbsolute(name) || path.posix.isAbsolute(name);

  if (!name || name.includes('\0') || isAbsolute) {
    throw new Error(`Refusing to download directory entry "${name}": it is not a relative path`);
  }

  const root = path.resolve(dest);
  const target = path.resolve(root, name);
  const relative = path.relative(root, target);

  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`Refusing to download directory entry "${name}": it points outside the destination folder`);
  }

  return target;
};
