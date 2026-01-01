/**
 * URL Encoder/Decoder
 */

export function urlEncode(str: string): string {
    return encodeURIComponent(str);
}

export function urlDecode(str: string): string {
    return decodeURIComponent(str);
}
