/**
 * colors.js - Color Configuration
 * Centralized color definitions for consistent theming across the bot
 */

const { hexToDecimal } = require('../utils/helpers');

const colors = {
  // Primary theme colors
  primary:     '#1a1a2e',  // Dark navy - main background
  secondary:   '#e94560',  // Crimson red - accents
  accent:      '#ffffff',  // White - text highlights
  black:       '#000000',  // Pure black

  // UI colors
  success:     '#00d2d3',  // Teal - success states
  warning:     '#feca57',  // Yellow - warning states
  error:       '#ff6b6b',  // Red - error states
  info:        '#54a0ff',  // Blue - informational

  // Embed-specific dark theme colors
  embedDark:   '#2f3136',  // Discord dark embed
  embedDarker: '#23272a',  // Darker embed
  embedDarkest:'#1a1a2e',  // Darkest theme

  // Category-specific colors
  general:     '#e94560',  // Red for general rules
  tickets:     '#00d2d3',  // Teal for ticket rules
  conduct:     '#feca57',  // Yellow for conduct rules
  default:     '#2f3136',  // Default embed color
};

module.exports = colors;
