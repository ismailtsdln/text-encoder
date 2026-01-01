/**
 * IOC Defanger / Refanger
 * Safely display Malicious URLs and IPs
 */

/**
 * Defangs a string (e.g. 1.1.1.1 -> 1[.]1[.]1[.]1, http -> hXXp)
 * @param {string} str - Input indicator (IP, URL, etc)
 * @returns {string} Defanged string
 */
export function defang(str: string): string {
    return str
        .replace(/\./g, '[.]')
        .replace(/http/gi, 'hXXp');
}

/**
 * Refangs a defanged indicator back to its original form
 * @param {string} str - Defanged indicator
 * @returns {string} Original form
 */
export function refang(str: string): string {
    return str
        .replace(/\[\.\]/g, '.')
        .replace(/hXXp/gi, 'http');
}
