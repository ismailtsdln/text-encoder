export interface DecodedJWT {
    header: any;
    payload: any;
    signature: string | undefined;
}
export declare function decodeJWT(token: string): DecodedJWT | null;
//# sourceMappingURL=jwt.d.ts.map