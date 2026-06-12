/**
 * helpers.js - Utility Functions
 * Common helper functions used throughout the bot
 */

/**
 * Convert a hex color code to a decimal number (for Discord.js)
 * @param {string} hex - Hex color code (e.g., '#e94560')
 * @returns {number} Decimal representation of the color
 */
function hexToDecimal(hex) {
  return parseInt(hex.replace('#', ''), 16);
}

/**
 * Sleep/delay utility for async operations
 * @param {number} ms - Milliseconds to wait
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Format a timestamp for Discord embeds
 * @returns {string} Formatted timestamp string
 */
function getTimestamp() {
  return new Date().toISOString();
}

/**
 * Truncate a string to a maximum length with ellipsis
 * @param {string} str - Input string
 * @param {number} maxLen - Maximum length
 * @returns {string} Truncated string
 */
function truncate(str, maxLen = 1024) {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 3) + '...';
}

/**
 * Generate a random ID-like string
 * @param {number} length - Desired length
 * @returns {string} Random string
 */
function randomId(length = 8) {
  return Math.random().toString(36).substring(2, 2 + length);
}

module.exports = {
  hexToDecimal,
  sleep,
  getTimestamp,
  truncate,
  randomId,
};
