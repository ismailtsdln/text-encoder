/**
 * String Analysis Utilities
 */
export function analyzeString(str) {
    const len = str.length;
    const frequencies = {};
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
//# sourceMappingURL=analysis.js.map