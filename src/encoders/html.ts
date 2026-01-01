/**
 * HTML Entity Encoder/Decoder
 */

/**
 * Encodes special characters as HTML entities
 * @param {string} str - Input string
 * @returns {string} HTML encoded string
 */
export function htmlEntityEncode(str: string): string {
    return str.replace(/[\u00A0-\u9999<>&/]/g, function (i) {
        return '&#' + i.charCodeAt(0) + ';';
    });
}

/**
 * Decodes HTML entities back to characters
 * @param {string} str - HTML encoded string
 * @returns {string} Decoded string
 */
export function htmlEntityDecode(str: string): string {
    return str.replace(/&#(\d+);/g, function (match, dec) {
        return String.fromCharCode(parseInt(dec, 10));
    });
}
