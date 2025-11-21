# @ppicapietra/capacitor-ip-info

A Capacitor plugin to get the current local IP address with network connection validation. Works seamlessly across iOS, Android, and Web platforms.

## Features

- ✅ Get local IP address on iOS, Android, and Web
- ✅ Network connection validation
- ✅ Cross-platform compatibility
- ✅ TypeScript support
- ✅ Simple and intuitive API

## Installation

### From npm

```bash
npm install @ppicapietra/capacitor-ip-info
npx cap sync
```

### From GitHub

```bash
npm install github:ppicapietra/capacitor-plugin-ip-info
npx cap sync
```

## Supported Platforms

- iOS
- Android
- Web

## Usage

```typescript
import { CapacitorIpInfo } from '@ppicapietra/capacitor-ip-info';

async function getCurrentIp() {
  try {
    const result = await CapacitorIpInfo.getIpAddress();
    console.log('IP Address:', result.ip);
    console.log('Connected:', result.connected);
  } catch (error) {
    console.error('Error getting IP address:', error);
  }
}
```

### Example with React

```typescript
import { CapacitorIpInfo } from '@ppicapietra/capacitor-ip-info';
import { useEffect, useState } from 'react';

function IpDisplay() {
  const [ipInfo, setIpInfo] = useState<{ ip: string; connected: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIp = async () => {
      try {
        const result = await CapacitorIpInfo.getIpAddress();
        setIpInfo(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
    };

    fetchIp();
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (!ipInfo) return <div>Loading...</div>;

  return (
    <div>
      <h2>IP Information</h2>
      <p>IP Address: {ipInfo.ip}</p>
      <p>Status: {ipInfo.connected ? 'Connected' : 'Disconnected'}</p>
    </div>
  );
}
```

### Example with Vue

```vue
<template>
  <div>
    <h2>IP Information</h2>
    <div v-if="error">Error: {{ error }}</div>
    <div v-else-if="ipInfo">
      <p>IP Address: {{ ipInfo.ip }}</p>
      <p>Status: {{ ipInfo.connected ? 'Connected' : 'Disconnected' }}</p>
    </div>
    <div v-else>Loading...</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { CapacitorIpInfo } from '@ppicapietra/capacitor-ip-info';

const ipInfo = ref<{ ip: string; connected: boolean } | null>(null);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    ipInfo.value = await CapacitorIpInfo.getIpAddress();
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unknown error';
  }
});
</script>
```

## API

<docgen-index>

* [`getIpAddress()`](#getipaddress)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### getIpAddress()

```typescript
getIpAddress() => Promise<IpInfo>
```

Get the current local IP address of the device

**Returns:** <code>Promise&lt;<a href="#ipinfo">IpInfo</a>&gt;</code>

--------------------


### Interfaces


#### IpInfo

| Prop            | Type                 | Description                                  |
| --------------- | -------------------- | -------------------------------------------- |
| **`ip`**        | <code>string</code>  | The local IP address of the device           |
| **`connected`** | <code>boolean</code> | Whether the device is connected to a network |

</docgen-api>

## Platform Specific Notes

### iOS

- The plugin automatically prioritizes Wi-Fi (en0) and cellular (pdp_ip0) interfaces
- No special permissions required

### Android

- Requires `ACCESS_NETWORK_STATE` and `INTERNET` permissions (automatically added)
- Returns IPv4 addresses by default

### Web

- Uses WebRTC to determine the local IP address
- Falls back gracefully if WebRTC is not available
- Respects browser security policies

## Error Handling

The plugin throws errors in the following cases:

- **No network connection**: When the device is not connected to any network
- **Unable to retrieve IP**: When the IP address cannot be determined
- **Timeout (Web only)**: When WebRTC takes too long to respond (5 second timeout)

Always wrap calls in a try-catch block:

```typescript
try {
  const result = await CapacitorIpInfo.getIpAddress();
  // Handle success
} catch (error) {
  // Handle error
  console.error('Failed to get IP:', error);
}
```

## Development

### Building

```bash
npm run build
```

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run fmt
```

### Testing

```bash
npm run verify
```

## Publishing

### To npm

1. Update version in `package.json`
2. Build the plugin: `npm run build`
3. Publish: `npm publish --access public`

### To GitHub

1. Commit your changes
2. Create a tag: `git tag v1.0.0`
3. Push with tags: `git push origin main --tags`

Users can then install directly from GitHub:

```bash
npm install github:ppicapietra/capacitor-plugin-ip-info#v1.0.0
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

MIT © ppicapietra

See [LICENSE](LICENSE) for more information.

## Changelog

### 1.0.0 (Initial Release)

- Initial release
- Support for iOS, Android, and Web platforms
- Network connection validation
- Local IP address retrieval

## Support

If you encounter any issues or have questions:

- Open an issue on [GitHub](https://github.com/ppicapietra/capacitor-plugin-ip-info/issues)
- Check existing issues for solutions

## Related

- [Capacitor](https://capacitorjs.com/)
- [Capacitor Plugins](https://capacitorjs.com/docs/plugins)

---

Made with ❤️ by ppicapietra
