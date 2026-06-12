# 🛡️ Sentoria System

A professional Discord bot with an interactive rules panel featuring dropdown menus, navigation buttons, and role rewards.

---

## 📋 Features

- **Interactive Rules Panel** — Dropdown menu to browse rule categories
- **Navigation Buttons** — Home, Previous, Next for multi-page rules
- **Accept Rules** — Button that auto-grants a role
- **Logging** — Tracks who accepted rules and when
- **JSON-based Rules** — Edit rules without touching code
- **Dark Theme** — Professional black, red, and white design
- **Bilingual** — Full Arabic and English support

---

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
cd "C:\Users\moham\Desktop\Sentoria System"
npm install
```

### 2. Create Bot Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **"New Application"** → Name it **"Sentoria System"**
3. Go to **Bot** tab → Click **"Reset Token"** → Copy the token
4. Go to **OAuth2** tab → Copy the **Client ID**

### 3. Configure Environment

Copy `.env.example` to `.env` and fill in:

```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_test_server_id_here
```

### 4. Configure Settings

Edit `config/config.json`:

```json
{
  "roles": {
    "acceptedRole": "YOUR_ROLE_ID_HERE"
  },
  "channels": {
    "logChannel": "YOUR_LOG_CHANNEL_ID_HERE"
  }
}
```

**To get IDs:** Enable Developer Mode in Discord → Right-click a role/channel → Copy ID.

### 5. Invite the Bot

1. Go to **OAuth2** → **URL Generator**
2. Select scopes: `bot`, `applications.commands`
3. Select permissions: `Administrator` (or minimal: Manage Roles, Send Messages, Use Slash Commands)
4. Copy the generated URL and open it in your browser

### 6. Deploy Commands

```bash
npm run deploy
```

### 7. Start the Bot

```bash
npm start
```

---

## 📁 Project Structure

```
Sentoria System/
├── index.js                 # Main bot entry point
├── deploy-commands.js       # Registers slash commands
├── package.json             # Dependencies
├── .env                     # Secrets (create from .env.example)
│
├── config/
│   ├── config.json          # Bot settings, roles, colors
│   └── colors.js            # Color definitions
│
├── commands/
│   └── rules.js             # /rules slash command
│
├── events/
│   ├── ready.js             # Bot startup event
│   ├── interactionCreate.js # Handles all interactions
│   └── guildMemberAdd.js    # New member join event
│
├── components/
│   ├── rulesEmbed.js        # Embed builder functions
│   ├── selectMenu.js        # Dropdown menu handler
│   └── buttons.js           # Button interaction handler
│
├── data/
│   └── rules/
│       ├── general.json     # General rules data
│       └── tickets.json     # Ticket rules data
│
└── utils/
    ├── helpers.js           # Utility functions
    └── logger.js            # Console logging
```

---

## ➕ Adding New Rule Categories

1. Create a new `.json` file in `data/rules/` (e.g., `moderation.json`)
2. Use this template:

```json
{
  "id": "moderation",
  "name": "Moderation Rules",
  "nameAr": "قواعد الإشراف",
  "emoji": "🔨",
  "description": "Rules for moderator interactions",
  "descriptionAr": "قواعد التفاعل مع المoderators",
  "color": "#feca57",
  "rules": [
    {
      "id": 1,
      "title": "Respect Moderator Decisions",
      "titleAr": "احترم قرارات المoderators",
      "description": "All moderator decisions are final.",
      "descriptionAr": "جميع قرارات المoderators نهائية.",
      "emoji": "⚖️"
    }
  ]
}
```

3. Restart the bot — the new category appears automatically!

---

## ⚙️ Configuration Options

| Setting | Location | Description |
|---------|----------|-------------|
| `acceptedRole` | `config/config.json` | Role granted when users accept rules |
| `logChannel` | `config/config.json` | Channel for rule acceptance logs |
| `colors` | `config/colors.js` | Theme colors |
| `banners` | `config/config.json` | Custom banner URLs |
| `footer` | `config/config.json` | Embed footer text |

---

## 🎨 Customization

### Change Colors

Edit `config/colors.js`:

```js
const colors = {
  primary:   '#1a1a2e',  // Dark background
  secondary: '#e94560',  // Accent red
  accent:    '#ffffff',  // White
  // Add more...
};
```

### Change Banner

Edit `config/config.json` → `banners` section, or modify embed thumbnails in `rulesEmbed.js`.

---

## 🛠️ Commands

| Command | Permission | Description |
|---------|------------|-------------|
| `/rules` | Administrator | Sends the interactive rules panel |

---

## 📜 License

MIT License — Free to use and modify.

---

**Sentoria System © All Rights Reserved**
