/**
 * String Analysis Utilities
 */
export interface AnalysisResult {
    length: number;
    entropy: number;
    charDistribution: Record<string, number>;
}
/**
 * Analyzes string entropy and character distribution
 * @param {string} str - Input string
 * @returns {AnalysisResult} Analysis data
 */
export declare function analyzeString(str: string): AnalysisResult;
//# sourceMappingURL=analysis.d.ts.map