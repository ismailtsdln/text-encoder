/**
 * Hashing Utilities (MD5, SHA family)
 */
import CryptoJS from 'crypto-js';

/**
 * MD5 hashing
 * @param {string} str - Input string
 * @returns {string} MD5 hash
 */
export function md5(str: string): string {
    return CryptoJS.MD5(str).toString();
}

/**
 * SHA1 hashing
 * @param {string} str - Input string
 * @returns {string} SHA1 hash
 */
export function sha1(str: string): string {
    return CryptoJS.SHA1(str).toString();
}

/**
 * SHA256 hashing
 * @param {string} str - Input string
 * @returns {string} SHA256 hash
 */
export function sha256(str: string): string {
    return CryptoJS.SHA256(str).toString();
}

/**
 * SHA512 hashing
 * @param {string} str - Input string
 * @returns {string} SHA512 hash
 */
export function sha512(str: string): string {
    return CryptoJS.SHA512(str).toString();
}
