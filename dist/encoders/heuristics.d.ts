/**
 * Heuristics Engine
 * Detects likely encoding formats based on character sets and patterns.
 */
export interface DetectionResult {
    format: string;
    confidence: number;
}
/**
 * Heuristics Engine
 * Detects likely encoding formats based on character sets and patterns.
 * @param {string} text - Input text
 * @returns {DetectionResult[]} Sorted list of potential formats with confidence scores
 */
export declare function detectFormat(text: string): DetectionResult[];
//# sourceMappingURL=heuristics.d.ts.map