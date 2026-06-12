/**
 * ============================================
 *   INTERACTION CREATE EVENT
 *   Handles slash commands
 * ============================================
 */

const { MessageFlags } = require('discord.js');
const logger = require('../utils/logger');

module.exports = {
  name: 'interactionCreate',
  once: false,

  async execute(interaction) {
    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands?.get(interaction.commandName);

      if (!command) {
        logger.warn(`No command handler found: ${interaction.commandName}`);
        return;
      }

      try {
        await command.execute(interaction);
      } catch (error) {
        logger.error(`Error executing ${interaction.commandName}:`, error);
        try {
          if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: '❌ An error occurred.', flags: MessageFlags.Ephemeral });
          } else {
            await interaction.reply({ content: '❌ An error occurred.', flags: MessageFlags.Ephemeral });
          }
        } catch (e) {}
      }
    }
  },
};
