function FindProxyForURL(url, host) {
    // Route Instagram and its subdomains through the SOCKS5 proxy.
    if (host === "instagram.com" || dnsDomainIs(host, ".instagram.com")) {
        return "SOCKS5 9.142.218.217:6881";
    }

    // Connect directly for all other websites.
    return "DIRECT";
}
