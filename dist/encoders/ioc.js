/**
 * IOC Defanger / Refanger
 * Safely display Malicious URLs and IPs
 */
export function defang(str) {
    return str
        .replace(/\./g, '[.]')
        .replace(/http/gi, 'hXXp');
}
export function refang(str) {
    return str
        .replace(/\[\.\]/g, '.')
        .replace(/hXXp/gi, 'http');
}
//# sourceMappingURL=ioc.js.map