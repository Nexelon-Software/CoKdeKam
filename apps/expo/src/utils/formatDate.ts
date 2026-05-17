/**
 * Formats a date string to Slovak short format (DD.M.YYYY)
 * @param dateString - ISO date string or null
 * @returns Formatted date string in format "DD.M.YYYY" or empty string if null
 */
export function formatSlovakDate(dateString: string | null): string {
  if (!dateString) return "";

  try {
    const date = new Date(dateString);

    // Check if date is valid
    if (Number.isNaN(date.getTime())) {
      return "";
    }

    const day = date.getDate();
    const month = date.getMonth() + 1; // getMonth() returns 0-11
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
}
