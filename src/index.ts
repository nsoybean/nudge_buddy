import TelegramBot from "node-telegram-bot-api";
import * as dotenv from "dotenv";
import * as chrono from "chrono-node";

dotenv.config();

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN must be provided!");
}

// Create a bot that uses 'polling' to fetch new updates
const bot = new TelegramBot(token, { polling: true });

// Listen for /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "Welcome! I am your bot. How can I help you dear?");
});

// Listen for any message
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const messageText = msg.text;

  console.log(`Received message from chatId:${chatId}: ${messageText}`);

  if (messageText) {
    const parsedDate = chrono.parseDate(messageText);
    console.log("🚀 parsedDate:", parsedDate);
  }

  // Echo the message back (optional)
  if (messageText && !messageText.startsWith("/")) {
    bot.sendMessage(chatId, `You said: ${messageText}`);
  }
});

console.log("Bot is running...");
