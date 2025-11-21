import { registerPlugin } from '@capacitor/core';
const CapacitorIpInfo = registerPlugin('CapacitorIpInfo', {
    web: () => import('./web').then((m) => new m.CapacitorIpInfoWeb()),
});
export * from './definitions';
export { CapacitorIpInfo };
//# sourceMappingURL=index.js.map