/**
 * Calculate reading time in minutes from text or HTML
 * @param {string} content
 * @returns {number} minutes
 */
const calculateReadingTime = (content) => {
  if (!content) return 1;
  // Strip HTML tags
  const plainText = content.replace(/<[^>]*>/g, ' ');
  // Count words
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 200;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
};

module.exports = { calculateReadingTime };
