/**
 * ============================================
 *   DEPLOY COMMANDS
 *   Registers slash commands with Discord
 * ============================================
 *
 * Run this script once to register your slash commands:
 *   node deploy-commands.js
 *
 * For development, commands are registered to a specific guild.
 * For production, commands are registered globally.
 */

require('dotenv').config();

const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const logger = require('./utils/logger');

// ============================================
// Load All Command Files
// ============================================
const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  commands.push(command.data.toJSON());
  logger.info(`Loaded command: ${command.data.name}`);
}

// ============================================
// Register Commands with Discord API
// ============================================
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

async function deployCommands() {
  try {
    logger.info(`Deploying ${commands.length} command(s)...`);

    // For GUILD-specific commands (instant, good for development):
    const guildData = await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );
    logger.success(`Successfully deployed ${guildData.length} command(s) to guild ${process.env.GUILD_ID}`);

    // For GLOBAL commands (takes ~1 hour to propagate, use for production):
    // const globalData = await rest.put(
    //   Routes.applicationCommands(process.env.CLIENT_ID),
    //   { body: commands }
    // );
    // logger.success(`Successfully deployed ${globalData.length} global command(s)`);

  } catch (error) {
    logger.error('Failed to deploy commands:', error);
    process.exit(1);
  }
}

deployCommands();
