/**
 * Hashing Utilities (MD5, SHA family)
 */
import CryptoJS from 'crypto-js';

export function md5(str: string): string {
    return CryptoJS.MD5(str).toString();
}

export function sha1(str: string): string {
    return CryptoJS.SHA1(str).toString();
}

export function sha256(str: string): string {
    return CryptoJS.SHA256(str).toString();
}

export function sha512(str: string): string {
    return CryptoJS.SHA512(str).toString();
}
