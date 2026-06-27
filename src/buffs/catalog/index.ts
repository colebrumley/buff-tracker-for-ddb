import type { Buff } from '../types';
import { ARCANE } from './arcane';
import { DIVINE } from './divine';
import { PRIMAL } from './primal';
import { OCCULT } from './occult';
import { ARTIFICER } from './artificer';
import { MARTIAL } from './martial';

// Aggregated catalog from every per-source file. library.ts merges this with the
// core list and de-dupes by id.
export const CATALOG: Buff[] = [
  ...ARCANE,
  ...DIVINE,
  ...PRIMAL,
  ...OCCULT,
  ...ARTIFICER,
  ...MARTIAL,
];
