package com.ppicapietra.capacitoripinfo;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CapacitorIpInfo")
public class CapacitorIpInfoPlugin extends Plugin {

    private CapacitorIpInfo implementation;

    @Override
    public void load() {
        implementation = new CapacitorIpInfo(getContext());
    }

    @PluginMethod
    public void getIpAddress(PluginCall call) {
        try {
            JSObject result = implementation.getIpAddress();
            call.resolve(result);
        } catch (Exception e) {
            call.reject("Failed to get IP address", e.getMessage(), e);
        }
    }
}
