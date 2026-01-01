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
export function detectFormat(text: string): DetectionResult[] {
    const results: DetectionResult[] = [];
    const cleanText = text.trim();

    // 1. Base64 check
    if (/^[A-Za-z0-9+/]*={0,2}$/.test(cleanText) && cleanText.length % 4 === 0) {
        results.push({ format: 'base64', confidence: 0.8 });
    }

    // 2. Hex check
    if (/^[0-9a-fA-F\s]+$/.test(cleanText) && cleanText.length % 2 === 0) {
        results.push({ format: 'hex', confidence: 0.7 });
    }

    // 3. Binary check
    if (/^[01\s]+$/.test(cleanText)) {
        results.push({ format: 'binary', confidence: 0.6 });
    }

    // 4. JWT check
    if (/^eyJ[a-zA-Z0-9_-]+\.eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+$/.test(cleanText)) {
        results.push({ format: 'jwt', confidence: 0.95 });
    }

    // 5. URL Encoded check
    if (/%[0-9a-fA-F]{2}/.test(cleanText)) {
        results.push({ format: 'url', confidence: 0.5 });
    }

    return results.sort((a, b) => b.confidence - a.confidence);
}
