const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'crystalsmpss.minekeep.gg', // Your new MineKeep Server IP
  port: 25565,                      // Standard Java server port
  username: 'darkness56xd@gmail.com', // REPLACE THIS with your Microsoft Minecraft Email
  auth: 'microsoft',                // CRITICAL: MineKeep blocks cracked bots; must be premium
  version: '1.20.4'                 // Set to your server's exact Java version (e.g., 1.20.4 or 1.21)
})

bot.on('spawn', () => {
  console.log('Success! The bot has joined crystalsmpss.minekeep.gg!')
  bot.chat('Hello! I am online.')
})

bot.on('error', (err) => console.log('Connection Error:', err))
bot.on('kicked', (reason) => console.log('Kicked from server:', reason))
