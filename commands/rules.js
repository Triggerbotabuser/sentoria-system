/**
 * ============================================
 *   /rules SLASH COMMAND
 *   Sends the rules panel to the channel
 * ============================================
 */

const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const { buildRulesEmbed } = require('../components/rulesEmbed');
const logger = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rules')
    .setDescription('Send the rules panel to the channel')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .setDMPermission(false),

  async execute(interaction) {
    try {
      await interaction.deferReply({ flags: MessageFlags.Ephemeral });

      const embeds = buildRulesEmbed();

      await interaction.channel.send({
        content: '@everyone',
        embeds,
      });

      await interaction.editReply({ content: '✅ Rules sent!' });
      logger.info(`${interaction.user.tag} used /rules in ${interaction.guild.name}`);
    } catch (error) {
      logger.error('Error in /rules command:', error);
      try {
        if (interaction.deferred || interaction.replied) {
          await interaction.followUp({ content: '❌ An error occurred.', flags: MessageFlags.Ephemeral });
        } else {
          await interaction.reply({ content: '❌ An error occurred.', flags: MessageFlags.Ephemeral });
        }
      } catch (e) {}
    }
  },
};
