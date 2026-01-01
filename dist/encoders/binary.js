/**
 * Binary Encoder/Decoder
 */
/**
 * Encodes a string to a Binary representation (8-bit per char)
 * @param {string} str - Input string
 * @returns {string} Space-separated binary string
 */
export function toBinary(str) {
    return str.split('').map(char => {
        return char.charCodeAt(0).toString(2).padStart(8, '0');
    }).join(' ');
}
/**
 * Decodes a binary string back to text
 * @param {string} str - Binary string (can have spaces)
 * @returns {string} Decoded text
 */
export function fromBinary(str) {
    const binaryArray = str.replace(/\s/g, '').match(/.{1,8}/g);
    if (!binaryArray)
        return '';
    return binaryArray.map(bin => {
        return String.fromCharCode(parseInt(bin, 2));
    }).join('');
}
//# sourceMappingURL=binary.js.map