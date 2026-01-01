/**
 * IOC Defanger / Refanger
 * Safely display Malicious URLs and IPs
 */
/**
 * Defangs a string (e.g. 1.1.1.1 -> 1[.]1[.]1[.]1, http -> hXXp)
 * @param {string} str - Input indicator (IP, URL, etc)
 * @returns {string} Defanged string
 */
export declare function defang(str: string): string;
/**
 * Refangs a defanged indicator back to its original form
 * @param {string} str - Defanged indicator
 * @returns {string} Original form
 */
export declare function refang(str: string): string;
//# sourceMappingURL=ioc.d.ts.map