/**
 * Format ISO date string into readable format (e.g., Nov 12, 2026)
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

/**
 * Format numbers with K/M suffixes (e.g. 4520 -> 4.5k)
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

/**
 * Resolve image URL whether it's an external URL (Cloudinary/Unsplash) or a local /uploads path
 */
export const getImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  // If it's a relative path starting with /uploads
  if (url.startsWith('/uploads')) {
    // In dev, Vite proxy handles /uploads. In production, VITE_API_URL handles base
    return url;
  }
  return url;
};

/**
 * Truncate long strings with ellipsis
 */
export const truncateText = (text, maxLength = 120) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};
