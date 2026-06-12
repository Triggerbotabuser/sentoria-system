/**
 * logger.js - Logging Utility
 * Handles all bot logging with colored console output
 */

const colors = {
  reset:   '\x1b[0m',
  red:     '\x1b[31m',
  green:   '\x1b[32m',
  yellow:  '\x1b[33m',
  blue:    '\x1b[34m',
  magenta: '\x1b[35m',
  cyan:    '\x1b[36m',
  white:   '\x1b[37m',
  gray:    '\x1b[90m',
};

const prefix = {
  info:    `${colors.cyan}[INFO]${colors.reset}`,
  success: `${colors.green}[SUCCESS]${colors.reset}`,
  warn:    `${colors.yellow}[WARN]${colors.reset}`,
  error:   `${colors.red}[ERROR]${colors.reset}`,
  debug:   `${colors.gray}[DEBUG]${colors.reset}`,
  event:   `${colors.magenta}[EVENT]${colors.reset}`,
};

function getTimestamp() {
  return new Date().toLocaleString('en-US', {
    hour:   '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

const logger = {
  info(message) {
    console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.info} ${message}`);
  },

  success(message) {
    console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.success} ${message}`);
  },

  warn(message) {
    console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.warn} ${message}`);
  },

  error(message, error = null) {
    console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.error} ${message}`);
    if (error) console.error(error);
  },

  debug(message) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.debug} ${message}`);
    }
  },

  event(message) {
    console.log(`${colors.gray}[${getTimestamp()}]${colors.reset} ${prefix.event} ${message}`);
  },

  // Special formatted output for banner
  banner() {
    console.log(`
${colors.red}╔══════════════════════════════════════════════════╗
║                                                  ║
║        ███████╗██╗░░░██╗███████╗███╗░░██╗        ║
║        ██╔════╝╚██╗░██╔╝██╔════╝████╗░██║        ║
║        ███████╗░╚████╔╝ █████╗░░██╔██╗██║        ║
║        ╚════██║░░╚██╔╝░ ╚════██╗██║╚████║        ║
║        ███████║░░░██║░░ ███████║██║░╚███║        ║
║        ╚══════╝░░░╚═╝░░ ╚══════╝╚═╝░░╚══╝        ║
║                                                  ║
║           S Y S T E M   B O T   v1.0             ║
║                                                  ║
╚══════════════════════════════════════════════════╝${colors.reset}
    `);
  },
};

module.exports = logger;
