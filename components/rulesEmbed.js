/**
 * ============================================
 *   RULES EMBED BUILDER
 *   Beautiful dark-themed rules display
 * ============================================
 */

const { EmbedBuilder } = require('discord.js');
const config = require('../config/config.json');
const fs = require('fs');
const path = require('path');

const rulesPath = path.join(__dirname, '..', 'data', 'rules');

function loadAllRules() {
  try {
    const files = fs.readdirSync(rulesPath).filter(f => f.endsWith('.json'));
    return files.map(file =>
      JSON.parse(fs.readFileSync(path.join(rulesPath, file), 'utf8'))
    );
  } catch (error) {
    console.error('Failed to load rules:', error);
    return [];
  }
}

function buildRulesEmbed() {
  const allCategories = loadAllRules();
  const embeds = [];

  allCategories.forEach((category, catIndex) => {
    let desc = '';

    const catName = category.nameAr || category.name || 'Rules';
    const catEmoji = category.emoji || '📋';

    category.rules.forEach(rule => {
      const title = rule.titleAr || rule.title || 'Rule';
      const emoji = rule.emoji || '•';
      const description = rule.descriptionAr || rule.description || '';

      desc += `> ${emoji} **${title}**\n`;

      if (description) {
        desc += `> ${description}\n`;
      }

      if (rule.bullets && rule.bullets.length > 0) {
        rule.bullets.forEach(bullet => {
          const text = typeof bullet === 'string' ? bullet : (bullet.textAr || bullet.text || '');
          if (text) {
            desc += `> ‣ ${text}\n`;
          }
        });
      }

      desc += '\n';
    });

    const embed = new EmbedBuilder()
      .setTitle(`${catEmoji}  ${catName}`)
      .setDescription(desc || 'No rules available.')
      .setColor(0xe94560)
      .setFooter({
        text: `Sentoria System © All Rights Reserved`,
      })
      .setTimestamp();

    embeds.push(embed);
  });

  return embeds;
}

module.exports = { buildRulesEmbed };
