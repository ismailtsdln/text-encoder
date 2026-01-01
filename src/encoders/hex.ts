/**
 * UTF-8 and Hex Utilities
 */

/**
 * Encodes a string to Hexadecimal
 * @param {string} str - Input string
 * @returns {string} Hex string
 */
export function toHex(str: string): string {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += str.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return result;
}

/**
 * Decodes a hex string back to text
 * @param {string} str - Hex string
 * @returns {string} Decoded text
 */
export function fromHex(str: string): string {
    const hex = str.toString().replace(/[^0-9a-fA-F]/g, '');
    let result = '';
    for (let i = 0; i < hex.length; i += 2) {
        result += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16));
    }
    return result;
}
