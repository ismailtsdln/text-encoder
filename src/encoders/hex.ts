/**
 * UTF-8 and Hex Utilities
 */

export function toHex(str: string): string {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += str.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return result;
}

export function fromHex(str: string): string {
    const hex = str.toString().replace(/[^0-9a-fA-F]/g, '');
    let result = '';
    for (let i = 0; i < hex.length; i += 2) {
        result += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return result;
}
