/**
 * ============================================
 *   BUTTON INTERACTION HANDLER
 *   Handles Accept and Dismiss buttons
 * ============================================
 */

const fs = require('fs');
const path = require('path');
const { MessageFlags } = require('discord.js');

const config = require('../config/config.json');
const colors = require('../config/colors');
const { hexToDecimal } = require('../utils/helpers');
const logger = require('../utils/logger');

module.exports = async function handleButtons(interaction) {
  const { customId, user } = interaction;

  // ========================================
  // ACCEPT BUTTON - Accept the rules
  // ========================================
  if (customId === 'rules_accept') {
    const roleId = config.roles.acceptedRole;

    if (!roleId || roleId === 'YOUR_ROLE_ID_HERE') {
      return interaction.reply({
        content: '❌ The accepted role is not configured. Contact an administrator.',
        flags: MessageFlags.Ephemeral,
      });
    }

    try {
      const member = await interaction.guild.members.fetch(user.id);
      const role = interaction.guild.roles.cache.get(roleId);

      if (!role) {
        return interaction.reply({
          content: '❌ The configured role does not exist. Contact an administrator.',
          flags: MessageFlags.Ephemeral,
        });
      }

      if (member.roles.cache.has(roleId)) {
        return interaction.reply({
          content: '✅ You have already accepted the rules!',
          flags: MessageFlags.Ephemeral,
        });
      }

      await member.roles.add(role);
      logRuleAcceptance(interaction, user, role);

      await interaction.reply({
        content: `✅ **تم قبول القواعد!** تم منحك رتبة **${role.name}**. مرحبباً بك في المجتمع!`,
        flags: MessageFlags.Ephemeral,
      });

    } catch (error) {
      logger.error('Failed to grant role:', error);
      await interaction.reply({
        content: '❌ Failed to grant the role. Contact an administrator.',
        flags: MessageFlags.Ephemeral,
      });
    }
    return;
  }

  // ========================================
  // DISMISS BUTTON - Delete the message
  // ========================================
  if (customId === 'rules_dismiss') {
    try {
      await interaction.message.delete();
    } catch (error) {
      logger.error('Failed to delete message:', error);
    }
    return;
  }
};

// ============================================
// Helper: Log rule acceptance
// ============================================
function logRuleAcceptance(interaction, user, role) {
  const logChannelId = config.channels.logChannel;

  if (!logChannelId || logChannelId === 'YOUR_LOG_CHANNEL_ID_HERE') {
    logger.info(`${user.tag} accepted rules and was granted ${role.name}`);
    return;
  }

  try {
    const logChannel = interaction.guild.channels.cache.get(logChannelId);
    if (!logChannel) {
      logger.warn('Log channel not found');
      return;
    }

    const { EmbedBuilder } = require('discord.js');

    const logEmbed = new EmbedBuilder()
      .setTitle('📜 قواعد مقبولة')
      .setDescription(`${user} قام بقبول قواعد السيرفر.`)
      .addFields(
        { name: '👤 العضو', value: `${user.tag} (${user.id})`, inline: true },
        { name: '🏷️ الرتبة', value: role.name, inline: true },
        { name: '📍 القناة', value: `${interaction.channel}`, inline: true }
      )
      .setColor(hexToDecimal(colors.success))
      .setThumbnail(user.displayAvatarURL({ dynamic: true }))
      .setFooter({ text: config.bot.footer })
      .setTimestamp();

    logChannel.send({ embeds: [logEmbed] });
  } catch (error) {
    logger.error('Failed to log rule acceptance:', error);
  }
}
