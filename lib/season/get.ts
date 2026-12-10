import 'server-only';
import { buildSeason } from './build.js';
import SNAPSHOT from './snapshot.json';

/* while the site is being built a league that doesn't answer must not stop the deploy: the copy shipped with the code is
   used for it. Once live, a failure keeps the last good copy (Next keeps the previous version when a regeneration throws). */
export async function getSeason(): Promise<Record<string, unknown>> {
  const building = process.env.NEXT_PHASE === 'phase-production-build';
  return buildSeason(building ? SNAPSHOT : null);
}

export const asScript = (data: unknown) => 'window.SEASON = ' + JSON.stringify(data).replace(/</g, '\\u003c') + ';\n';
