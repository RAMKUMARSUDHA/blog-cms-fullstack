const slugifyLib = require('slugify');

/**
 * Generate a clean URL-friendly slug from string
 * @param {string} text
 * @returns {string}
 */
const createSlug = (text) => {
  if (!text) return '';
  return slugifyLib(text, {
    lower: true,
    strict: true,
    trim: true,
    remove: /[*+~.()'"!:@]/g,
  });
};

module.exports = { createSlug };
