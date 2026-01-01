/**
 * Simple Ciphers
 */

/**
 * ROT13 Implementation
 */
export function rot13(str: string): string {
    return str.replace(/[a-zA-Z]/g, function (c) {
        const code = c.charCodeAt(0);
        const base = c <= 'Z' ? 90 : 122; // upper limit
        // Rot13: if char code + 13 > limit, subtract 26
        const shifted = code + 13;
        const final = shifted > base ? code - 13 : shifted;
        return String.fromCharCode(final);
    });
}

/**
 * Caesar Cipher
 */
export function caesar(str: string, shift: number): string {
    if (shift < 0) return caesar(str, shift + 26);

    return str.replace(/[a-zA-Z]/g, function (c) {
        const code = c.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
    });
}
