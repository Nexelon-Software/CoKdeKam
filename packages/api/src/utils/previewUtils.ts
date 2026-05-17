/**
 * Utility functions for calculating preview content (10% of total)
 */

/**
 * Calculates the preview duration (10% of total duration)
 * @param totalDurationSec - Total duration in seconds
 * @returns Preview duration in seconds (floored to integer)
 */
export function calculatePreviewDuration(totalDurationSec: number): number {
  return Math.floor(totalDurationSec * 0.1); // 10% preview
}

/**
 * Extracts the first 10% of text content based on duration ratio
 * @param fullText - Full text content
 * @param previewDurationSec - Preview duration in seconds
 * @param totalDurationSec - Total duration in seconds
 * @returns First 10% of text content
 */
export function getPreviewText(
  fullText: string,
  previewDurationSec: number,
  totalDurationSec: number,
): string {
  if (!fullText || totalDurationSec <= 0) {
    return "";
  }
  const previewRatio = previewDurationSec / totalDurationSec;
  const previewLength = Math.floor(fullText.length * previewRatio);
  return fullText.substring(0, previewLength);
}
