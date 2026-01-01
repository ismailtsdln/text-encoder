/**
 * Advanced Base Encoders (Base32, Base58)
 */
// Base32 RFC 4648
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
/**
 * Encodes a string to Base32 (RFC 4648)
 * @param {string} str - Input string
 * @returns {string} Base32 encoded string
 */
export function toBase32(str) {
    let bits = '';
    let res = '';
    const buffer = Buffer.from(str, 'utf-8');
    for (const b of buffer) {
        bits += b.toString(2).padStart(8, '0');
    }
    for (let i = 0; i < bits.length; i += 5) {
        const chunk = bits.slice(i, i + 5).padEnd(5, '0');
        res += BASE32_ALPHABET[parseInt(chunk, 2)];
    }
    while (res.length % 8 !== 0)
        res += '=';
    return res;
}
// Simple Base58 (Bitcoin alphabet)
const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
/**
 * Encodes a string to Base58 (Bitcoin Alphabet)
 * @param {string} str - Input string
 * @returns {string} Base58 encoded string
 */
export function toBase58(str) {
    let num = BigInt('0x' + Buffer.from(str, 'utf-8').toString('hex'));
    let res = '';
    while (num > 0n) {
        const rem = num % 58n;
        num = num / 58n;
        res = BASE58_ALPHABET[Number(rem)] + res;
    }
    // Handle leading zeros
    for (let i = 0; i < str.length && str[i] === '\0'; i++) {
        res = '1' + res;
    }
    return res;
}
//# sourceMappingURL=advanced-base.js.map