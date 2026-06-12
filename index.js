/**
 * ============================================
 *   SENTORIA SYSTEM - Main Entry Point
 *   Professional Discord Bot v1.0
 * ============================================
 *
 * This is the main entry point for the Sentoria System bot.
 * It initializes the Discord client, loads all event handlers,
 * and starts the bot.
 */

require('dotenv').config();

const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const logger = require('./utils/logger');
const config = require('./config/config.json');

// ============================================
// Initialize Discord Client
// ============================================
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// ============================================
// Load Slash Commands
// ============================================
client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  client.commands.set(command.data.name, command);
  logger.info(`Loaded command: ${command.data.name}`);
}

// ============================================
// Load Event Handlers
// ============================================
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = require(filePath);

  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }

  logger.event(`Loaded event: ${event.name}`);
}

// ============================================
// Client Error Handling
// ============================================
client.on('error', (error) => {
  logger.error('Client error occurred:', error);
});

client.on('warn', (warning) => {
  logger.warn(`Client warning: ${warning}`);
});

// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise);
  logger.error('Reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

// ============================================
// Login to Discord
// ============================================
logger.banner();
logger.info('Starting Sentoria System...');

client.login(process.env.DISCORD_TOKEN)
  .then(() => {
    logger.success('Bot is now online and ready!');
  })
  .catch((error) => {
    logger.error('Failed to login to Discord:', error);
    process.exit(1);
  });

module.exports = client;
