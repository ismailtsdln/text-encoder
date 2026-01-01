/**
 * String Analysis Utilities
 */

export interface AnalysisResult {
    length: number;
    entropy: number;
    charDistribution: Record<string, number>;
}

export function analyzeString(str: string): AnalysisResult {
    const len = str.length;
    const frequencies: Record<string, number> = {};

    for (const char of str) {
        frequencies[char] = (frequencies[char] || 0) + 1;
    }

    for (const char in frequencies) {
        const count = frequencies[char];
        if (count) {
            const p = count / len;
            entropy -= p * Math.log2(p);
        }
    }

    return {
        length: len,
        entropy,
        charDistribution: frequencies
    };
}
