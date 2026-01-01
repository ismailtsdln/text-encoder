/**
 * URL Encoder/Decoder
 */

/**
 * URL Encodes a string
 * @param {string} str - Input string
 * @returns {string} URL encoded string
 */
export function urlEncode(str: string): string {
    return encodeURIComponent(str);
}

/**
 * URL Decodes a string
 * @param {string} str - Encoded URL string
 * @returns {string} Decoded string
 */
export function urlDecode(str: string): string {
    return decodeURIComponent(str);
}
