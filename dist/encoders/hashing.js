/**
 * Hashing Utilities (MD5, SHA family)
 */
import CryptoJS from 'crypto-js';
export function md5(str) {
    return CryptoJS.MD5(str).toString();
}
export function sha1(str) {
    return CryptoJS.SHA1(str).toString();
}
export function sha256(str) {
    return CryptoJS.SHA256(str).toString();
}
export function sha512(str) {
    return CryptoJS.SHA512(str).toString();
}
//# sourceMappingURL=hashing.js.map