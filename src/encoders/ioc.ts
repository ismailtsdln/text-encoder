/**
 * IOC Defanger / Refanger
 * Safely display Malicious URLs and IPs
 */

export function defang(str: string): string {
    return str
        .replace(/\./g, '[.]')
        .replace(/http/gi, 'hXXp');
}

export function refang(str: string): string {
    return str
        .replace(/\[\.\]/g, '.')
        .replace(/hXXp/gi, 'http');
}
