import Foundation
import SystemConfiguration

@objc public class CapacitorIpInfo: NSObject {
    @objc public func getIpAddress() throws -> [String: Any] {
        guard let ip = getLocalIPAddress() else {
            throw NSError(
                domain: "CapacitorIpInfo",
                code: 1,
                userInfo: [NSLocalizedDescriptionKey: "Unable to retrieve IP address. Device may not be connected to a network."]
            )
        }
        
        return [
            "ip": ip,
            "connected": true
        ]
    }
    
    private func getLocalIPAddress() -> String? {
        var address: String?
        var ifaddr: UnsafeMutablePointer<ifaddrs>?
        
        guard getifaddrs(&ifaddr) == 0 else {
            return nil
        }
        
        guard let firstAddr = ifaddr else {
            return nil
        }
        
        // Iterate through linked list of interfaces
        for ifptr in sequence(first: firstAddr, next: { $0.pointee.ifa_next }) {
            let interface = ifptr.pointee
            let addrFamily = interface.ifa_addr.pointee.sa_family
            
            // Check for IPv4 address
            if addrFamily == UInt8(AF_INET) {
                // Get interface name
                let name = String(cString: interface.ifa_name)
                
                // We prioritize Wi-Fi (en0) and cellular (pdp_ip0) interfaces
                if name == "en0" || name == "pdp_ip0" {
                    var hostname = [CChar](repeating: 0, count: Int(NI_MAXHOST))
                    getnameinfo(
                        interface.ifa_addr,
                        socklen_t(interface.ifa_addr.pointee.sa_len),
                        &hostname,
                        socklen_t(hostname.count),
                        nil,
                        socklen_t(0),
                        NI_NUMERICHOST
                    )
                    address = String(cString: hostname)
                    break
                }
            }
        }
        
        freeifaddrs(ifaddr)
        return address
    }
}
