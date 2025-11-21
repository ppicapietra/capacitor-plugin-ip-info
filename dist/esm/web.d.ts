import { WebPlugin } from '@capacitor/core';
import type { CapacitorIpInfoPlugin, IpInfo } from './definitions';
export declare class CapacitorIpInfoWeb extends WebPlugin implements CapacitorIpInfoPlugin {
    getIpAddress(): Promise<IpInfo>;
    private getLocalIpViaWebRTC;
}
