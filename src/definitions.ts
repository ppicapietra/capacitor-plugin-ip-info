export interface CapacitorIpInfoPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
