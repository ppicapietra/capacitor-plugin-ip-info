var capacitorCapacitorIpInfo = (function (exports, core) {
    'use strict';

    const CapacitorIpInfo = core.registerPlugin('CapacitorIpInfo', {
        web: () => Promise.resolve().then(function () { return web; }).then((m) => new m.CapacitorIpInfoWeb()),
    });

    class CapacitorIpInfoWeb extends core.WebPlugin {
        async getIpAddress() {
            const isConnected = navigator.onLine;
            if (!isConnected) {
                throw new Error('No network connection available');
            }
            try {
                // For web, we need to use an external API to get the public IP
                // or use WebRTC to get the local IP
                const ip = await this.getLocalIpViaWebRTC();
                return {
                    ip: ip,
                    connected: true,
                };
            }
            catch (error) {
                throw new Error(`Unable to retrieve IP address: ${error.message}`);
            }
        }
        async getLocalIpViaWebRTC() {
            return new Promise((resolve, reject) => {
                const pc = new RTCPeerConnection({
                    iceServers: [],
                });
                const timeout = setTimeout(() => {
                    pc.close();
                    reject(new Error('Timeout while getting local IP'));
                }, 5000);
                pc.createDataChannel('');
                pc.createOffer()
                    .then((offer) => pc.setLocalDescription(offer))
                    .catch((err) => {
                    clearTimeout(timeout);
                    pc.close();
                    reject(err);
                });
                pc.onicecandidate = (ice) => {
                    if (!ice || !ice.candidate || !ice.candidate.candidate) {
                        return;
                    }
                    const ipRegex = /([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3})/;
                    const match = ipRegex.exec(ice.candidate.candidate);
                    if (match && match[1]) {
                        clearTimeout(timeout);
                        pc.close();
                        resolve(match[1]);
                    }
                };
            });
        }
    }

    var web = /*#__PURE__*/Object.freeze({
        __proto__: null,
        CapacitorIpInfoWeb: CapacitorIpInfoWeb
    });

    exports.CapacitorIpInfo = CapacitorIpInfo;

    return exports;

})({}, capacitorExports);
//# sourceMappingURL=plugin.js.map
