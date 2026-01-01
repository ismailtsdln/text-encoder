/**
 * JWT Decoder (Debugging purpose only, no verification)
 */
import { fromBase64 } from './base64.js';

export interface DecodedJWT {
    header: any;
    payload: any;
    signature: string | undefined;
}

/**
 * Decodes a JWT token without verifying the signature
 * @param {string} token - JWT string
 * @returns {DecodedJWT | null} Decoded parts or null if invalid
 */
export function decodeJWT(token: string): DecodedJWT | null {
    try {
        const parts = token.split('.');
        if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
            throw new Error('Invalid JWT format');
        }

        const header = JSON.parse(fromBase64(parts[0]));
        const payload = JSON.parse(fromBase64(parts[1]));
        const signature = parts[2];

        return { header, payload, signature };
    } catch (e) {
        return null;
    }
}
