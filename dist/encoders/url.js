/**
 * URL Encoder/Decoder
 */
/**
 * URL Encodes a string
 * @param {string} str - Input string
 * @returns {string} URL encoded string
 */
export function urlEncode(str) {
    return encodeURIComponent(str);
}
/**
 * URL Decodes a string
 * @param {string} str - Encoded URL string
 * @returns {string} Decoded string
 */
export function urlDecode(str) {
    return decodeURIComponent(str);
}
//# sourceMappingURL=url.js.map