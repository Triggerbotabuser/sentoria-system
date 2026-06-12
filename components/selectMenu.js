/**
 * ============================================
 *   SELECT MENU HANDLER
 *   Handles dropdown menu interactions
 * ============================================
 *
 * When a user selects a category from the dropdown,
 * this handler updates the embed with the correct rules.
 */

const { buildCategoryEmbed, getCategoryComponents } = require('./rulesEmbed');
const colors = require('../config/colors');
const { hexToDecimal } = require('../utils/helpers');

// Track current page per user per category
const userPages = new Map();

module.exports = async function handleSelectMenu(interaction) {
  const { customId, values } = interaction;

  // Handle rules category selection
  if (customId === 'rules_category_select') {
    const categoryId = values[0];

    // Reset page to 0 when selecting a new category
    userPages.set(interaction.user.id, 0);

    // Get page info
    const fs = require('fs');
    const path = require('path');
    const rulesPath = path.join(__dirname, '..', 'data', 'rules');
    const category = JSON.parse(
      fs.readFileSync(path.join(rulesPath, `${categoryId}.json`), 'utf8')
    );

    const rulesPerPage = 3;
    const totalPages = Math.ceil(category.rules.length / rulesPerPage);

    // Build the category embed
    const embed = buildCategoryEmbed(categoryId, 0);
    const components = getCategoryComponents(categoryId, 0, totalPages);

    // Update the message with the new embed
    await interaction.update({
      embeds: [embed],
      components: components,
    });
  }
};
