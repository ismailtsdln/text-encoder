/**
 * Secret Detector
 * Flags strings that look like API keys, private keys, or high-entropy secrets.
 */
import { analyzeString } from './analysis.js';

export interface SecretMatch {
    type: string;
    description: string;
}

/**
 * Flags strings that look like API keys, private keys, or high-entropy secrets.
 * @param {string} text - Input text
 * @returns {SecretMatch[]} List of detected sensitive patterns
 */
export function detectSecrets(text: string): SecretMatch[] {
    const findings: SecretMatch[] = [];
    const cleanText = text.trim();

    // 1. Generic High Entropy Check
    const analysis = analyzeString(cleanText);
    if (analysis.entropy > 4.5 && cleanText.length > 20) {
        findings.push({
            type: 'High Entropy',
            description: 'String contains high randomness, likely an API key or encrypted data.'
        });
    }

    // 2. Pattern Matching
    const patterns = [
        {
            name: 'AWS Access Key ID',
            regex: /(A3T[A-Z0-9]|AKIA|AGPA|AIDA|AROA|AIPA|ANPA|ANVA|ASIA)[A-Z0-9]{16}/g
        },
        {
            name: 'Generic Private Key',
            regex: /-----BEGIN (RSA|EC|DSA|GPG|OPENSSH) PRIVATE KEY-----/g
        },
        {
            name: 'Slack Token',
            regex: /xox[baprs]-[0-9a-zA-Z]{10,48}/g
        }
    ];

    for (const p of patterns) {
        if (p.regex.test(cleanText)) {
            findings.push({
                type: 'Pattern Match',
                description: `Matches known pattern: ${p.name}`
            });
        }
    }

    return findings;
}
