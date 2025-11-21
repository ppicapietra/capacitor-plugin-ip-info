import { registerPlugin } from '@capacitor/core';

import type { CapacitorIpInfoPlugin } from './definitions';

const CapacitorIpInfo = registerPlugin<CapacitorIpInfoPlugin>('CapacitorIpInfo', {
  web: () => import('./web').then((m) => new m.CapacitorIpInfoWeb()),
});

export * from './definitions';
export { CapacitorIpInfo };
