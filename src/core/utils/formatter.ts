/**
 * Capitalizes the first letter of a given string.
 * @param str The string to capitalize.
 * @returns The capitalized string.
 */
export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Formats a Date object into a standardized, readable string (e.g., "August 5, 2025").
 * @param date The Date object to format.
 * @returns A formatted date string.
 */
export const formatReadableDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

/**
 * Truncates a string to a specified length and appends an ellipsis.
 * @param text The text to truncate.
 * @param maxLength The maximum length of the text before truncation.
 * @returns The truncated text string.
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
};
