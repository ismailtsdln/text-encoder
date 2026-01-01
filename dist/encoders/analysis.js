/**
 * String Analysis Utilities
 */
/**
 * Analyzes string entropy and character distribution
 * @param {string} str - Input string
 * @returns {AnalysisResult} Analysis data
 */
export function analyzeString(str) {
    const len = str.length;
    const frequencies = {};
    for (const char of str) {
        frequencies[char] = (frequencies[char] || 0) + 1;
    }
    let entropy = 0;
    for (const char in frequencies) {
        const count = frequencies[char];
        if (count && count > 0) {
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