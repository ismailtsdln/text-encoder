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
export declare function decodeJWT(token: string): DecodedJWT | null;
//# sourceMappingURL=jwt.d.ts.map