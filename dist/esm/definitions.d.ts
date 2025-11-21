export interface IpInfo {
    /**
     * The local IP address of the device
     */
    ip: string;
    /**
     * Whether the device is connected to a network
     */
    connected: boolean;
}
export interface CapacitorIpInfoPlugin {
    /**
     * Get the current local IP address of the device
     * @returns Promise with IP information
     * @throws Error if unable to retrieve IP address
     */
    getIpAddress(): Promise<IpInfo>;
}
