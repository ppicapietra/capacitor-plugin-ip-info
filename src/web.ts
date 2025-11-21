import { WebPlugin } from '@capacitor/core';

import type { CapacitorIpInfoPlugin } from './definitions';

export class CapacitorIpInfoWeb extends WebPlugin implements CapacitorIpInfoPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
