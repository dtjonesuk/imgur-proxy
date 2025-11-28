function FindProxyForURL(url, host) {
    if (dnsDomainIs(host, "imgur.com")) {
        return "PROXY hostname:8888";
    }
    return "DIRECT";
}
