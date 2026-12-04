import { Level1 } from './chain/level-1';

/** Like an app's CMS component registry: components by name, linked statically. */
export const registry = { level1: () => Promise.resolve(Level1) };
