/**
 * ============================================
 *   GUILD MEMBER ADD EVENT
 *   Fired when a new member joins the server
 * ============================================
 */

const logger = require('../utils/logger');
const config = require('../config/config.json');

module.exports = {
  name: 'guildMemberAdd',
  once: false,

  async execute(member) {
    logger.event(`New member joined: ${member.user.tag} in ${member.guild.name}`);

    // Optional: Send welcome message to a specific channel
    // Uncomment and configure the channel ID if needed
    /*
    try {
      const welcomeChannel = member.guild.channels.cache.get('YOUR_WELCOME_CHANNEL_ID');
      if (welcomeChannel) {
        await welcomeChannel.send({
          embeds: [{
            description: `Welcome ${member} to **${member.guild.name}**!\nPlease read the rules with \`/rules\``,
            color: 0xe94560,
          }],
        });
      }
    } catch (error) {
      logger.error('Failed to send welcome message:', error);
    }
    */
  },
};
