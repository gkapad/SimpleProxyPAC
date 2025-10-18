//
// 25.291.1919 - kapad`25
//
// https://en.wikipedia.org/wiki/Proxy_auto-config
// https://en.wikipedia.org/wiki/Web_Proxy_Auto-Discovery_Protocol
// https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling/Proxy_Auto-Configuration_PAC_file
// https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files
//

var FindProxyForURL = function(init, profiles) {
    return function(url, host) {
        "use strict";
        var result = init, scheme = url.substr(0, url.indexOf(":"));
        do {
            result = profiles[result];
            if (typeof result === "function") result = result(url, host, scheme);
        } while (typeof result !== "string" || result.charCodeAt(0) === 43);
        return result;
    };
}("+auto switch", {

    "+auto switch": function(url, host, scheme) {
        "use strict";

        //
        // Server local ips/host normal
        //
                if (/^"127\.0\.0\.0\/8"$/.test(host) || /^[^:]+:\/\/::*\//.test(url) || /^localhost$/.test(host) || /\.host$/.test(host) || /\.local$/.test(host) || /\.local1$/.test(host) || /\.local2$/.test(host) || /\.local3$/.test(host) || /\.local10$/.test(host) || /\.router$/.test(host)) return "DIRECT";

        //
        // Proxy I2P traffic through `i2p` local proxies
        //
                if (/\.i2p$/.test(host)) return "+i2p_proxy";

        //
        // Proxy TOR traffic through `tor` local proxies
        //
                if (/onion$/.test(host)) return "+tor_proxy";
                if (/(?:^|\.)exit$/.test(host)) return "+tor_proxy";

        //
        // Block some `ads` or `*.googletagmanager.com`
        //
                if (/(?:^|\.)googletagmanager\.com$/.test(host)) return "+blackhole_example";
                if (/(?:^|\.)adservice\.google\.com$/.test(host)) return "+blackhole_example";

        //
        // Set the default:
        //
           // return "+tor_proxy"; // force rest of the traffic through TOR
           return "DIRECT"; // allow rest of the traffic pass through
    },


    "+tor_proxy": function(url, host, scheme) {
        "use strict";
        return "SOCKS5 127.0.0.1:9050";
        },

    "+i2p_proxy": function(url, host, scheme) {
        "use strict";
        return "SOCKS5 127.0.0.1:4447";
        },

    "+blackhole_example": function(url, host, scheme) {
        "use strict";
        return "PROXY 0.0.0.0:1";
        }
});