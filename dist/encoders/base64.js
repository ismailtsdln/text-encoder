/**
 * Base64 Encoder/Decoder
 */
/**
 * Encodes a string to Base64
 * @param {string} str - Input string
 * @returns {string} Base64 encoded string
 */
export function toBase64(str) {
    try {
        return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (match, p1) {
            return String.fromCharCode(parseInt(p1, 16));
        }));
    }
    catch (e) {
        if (typeof Buffer !== 'undefined') {
            return Buffer.from(str, 'utf-8').toString('base64');
        }
        throw new Error('Unable to encode to Base64: ' + (e instanceof Error ? e.message : String(e)));
    }
}
/**
 * Decodes a Base64 string
 * @param {string} str - Base64 string
 * @returns {string} Decoded string
 */
export function fromBase64(str) {
    try {
        return decodeURIComponent(Array.prototype.map.call(atob(str), function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
    }
    catch (e) {
        if (typeof Buffer !== 'undefined') {
            return Buffer.from(str, 'base64').toString('utf-8');
        }
        throw new Error('Invalid Base64 string');
    }
}
//# sourceMappingURL=base64.js.map