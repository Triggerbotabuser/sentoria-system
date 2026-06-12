/**
 * ============================================
 *   READY EVENT
 *   Fired when the bot successfully connects
 * ============================================
 */

const { ActivityType } = require('discord.js');
const logger = require('../utils/logger');
const config = require('../config/config.json');

module.exports = {
  name: 'ready',
  once: true,

  execute(client) {
    logger.success(`Logged in as ${client.user.tag}`);
    logger.info(`Serving ${client.guilds.cache.size} guild(s) with ${client.users.cache.size} user(s)`);

    // Set bot status/activity
    client.user.setPresence({
      activities: [
        {
          name: 'Sentoria System',
          type: ActivityType.Watching,
        },
      ],
      status: 'online',
    });

    logger.info('Bot status set to: Watching Sentoria System');
    logger.info('=========================================');
    logger.info('  Sentoria System is ready!');
    logger.info('  Type /rules in Discord to test');
    logger.info('=========================================');
  },
};
