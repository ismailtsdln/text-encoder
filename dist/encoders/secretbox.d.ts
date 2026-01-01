export interface SecretMatch {
    type: string;
    description: string;
}
/**
 * Flags strings that look like API keys, private keys, or high-entropy secrets.
 * @param {string} text - Input text
 * @returns {SecretMatch[]} List of detected sensitive patterns
 */
export declare function detectSecrets(text: string): SecretMatch[];
//# sourceMappingURL=secretbox.d.ts.map