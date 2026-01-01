/**
 * HTML Entity Encoder/Decoder
 */

export function htmlEntityEncode(str: string): string {
    return str.replace(/[\u00A0-\u9999<>&/]/g, function (i) {
        return '&#' + i.charCodeAt(0) + ';';
    });
}

export function htmlEntityDecode(str: string): string {
    return str.replace(/&#(\d+);/g, function (match, dec) {
        return String.fromCharCode(dec);
    });
}
