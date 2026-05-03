const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(chatId,
`Welcome Student

This bot is created for students of
PM College of Excellence, Makronia Sagar

Please select an option:`, {
        reply_markup: {
            keyboard: [
                ["📢 Important Updates"],
                ["📚 My Course", "📝 My Exam"],
                ["📖 Library", "🆘 Help"]
            ],
            resize_keyboard: true
        }
    });
});

bot.on('message', (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if (text === "🆘 Help") {
        bot.sendMessage(chatId,
`Help Section

About: Student support bot
Developer: Educational System
Privacy: No data stored`, {
            reply_markup: {
                keyboard: [["🏠 Main Menu"]],
                resize_keyboard: true
            }
        });
    }

    else if (text === "🏠 Main Menu") {
        bot.sendMessage(chatId, "Main Menu", {
            reply_markup: {
                keyboard: [
                    ["📢 Important Updates"],
                    ["📚 My Course", "📝 My Exam"],
                    ["📖 Library", "🆘 Help"]
                ],
                resize_keyboard: true
            }
        });
    }

    else if (text === "📢 Important Updates") {
        bot.sendMessage(chatId, "No updates available yet.");
    }

    else if (text === "📚 My Course") {
        bot.sendMessage(chatId, "Select Course:", {
            reply_markup: {
                keyboard: [
                    ["BA", "BSc", "BCom"],
                    ["🏠 Main Menu"]
                ]
            }
        });
    }

    else if (text === "📝 My Exam") {
        bot.sendMessage(chatId, "Exam section coming soon.");
    }

    else if (text === "📖 Library") {
        bot.sendMessage(chatId, "Library section coming soon.");
    }
});
