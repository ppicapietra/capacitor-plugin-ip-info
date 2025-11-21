package com.ppicapietra.capacitoripinfo;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.Collections;
import java.util.List;

public class CapacitorIpInfo {

    private Context context;

    public CapacitorIpInfo(Context context) {
        this.context = context;
    }

    public JSObject getIpAddress() throws Exception {
        JSObject result = new JSObject();

        // Check network connectivity
        if (!isConnected()) {
            throw new Exception("No network connection available");
        }

        String ipAddress = getLocalIpAddress();
        if (ipAddress == null || ipAddress.isEmpty()) {
            throw new Exception("Unable to retrieve IP address. Device may not be connected to a network.");
        }

        result.put("ip", ipAddress);
        result.put("connected", true);
        return result;
    }

    private boolean isConnected() {
        ConnectivityManager connectivityManager = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
        if (connectivityManager != null) {
            NetworkInfo activeNetwork = connectivityManager.getActiveNetworkInfo();
            return activeNetwork != null && activeNetwork.isConnectedOrConnecting();
        }
        return false;
    }

    private String getLocalIpAddress() {
        try {
            List<NetworkInterface> interfaces = Collections.list(NetworkInterface.getNetworkInterfaces());
            for (NetworkInterface intf : interfaces) {
                List<InetAddress> addrs = Collections.list(intf.getInetAddresses());
                for (InetAddress addr : addrs) {
                    if (!addr.isLoopbackAddress()) {
                        String sAddr = addr.getHostAddress();
                        // Check if it's an IPv4 address
                        boolean isIPv4 = sAddr.indexOf(':') < 0;
                        if (isIPv4) {
                            return sAddr;
                        }
                    }
                }
            }
        } catch (Exception e) {
            Logger.error("CapacitorIpInfo", "Error getting IP address", e);
        }
        return null;
    }
}
