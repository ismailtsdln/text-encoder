/**
 * String Analysis Utilities
 */
export interface AnalysisResult {
    length: number;
    entropy: number;
    charDistribution: Record<string, number>;
}
export declare function analyzeString(str: string): AnalysisResult;
//# sourceMappingURL=analysis.d.ts.map