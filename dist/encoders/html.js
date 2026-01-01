/**
 * HTML Entity Encoder/Decoder
 */
export function htmlEntityEncode(str) {
    return str.replace(/[\u00A0-\u9999<>&/]/g, function (i) {
        return '&#' + i.charCodeAt(0) + ';';
    });
}
export function htmlEntityDecode(str) {
    return str.replace(/&#(\d+);/g, function (match, dec) {
        return String.fromCharCode(dec);
    });
}
//# sourceMappingURL=html.js.map