import Foundation
import Capacitor

/**
 * Please read the Capacitor iOS Plugin Development Guide
 * here: https://capacitorjs.com/docs/plugins/ios
 */
@objc(CapacitorIpInfoPlugin)
public class CapacitorIpInfoPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "CapacitorIpInfoPlugin"
    public let jsName = "CapacitorIpInfo"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getIpAddress", returnType: CAPPluginReturnPromise)
    ]
    private let implementation = CapacitorIpInfo()

    @objc func getIpAddress(_ call: CAPPluginCall) {
        do {
            let result = try implementation.getIpAddress()
            call.resolve(result)
        } catch {
            call.reject("Failed to get IP address", nil, error)
        }
    }
}
