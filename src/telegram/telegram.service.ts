import { Injectable, Logger } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private bot: Telegraf | null = null;

  constructor() {
    this.initBot();
  }

  private initBot() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token || token === 'YOUR_BOT_TOKEN') {
      this.logger.warn('TELEGRAM_BOT_TOKEN is not set. Telegram features will be disabled.');
      return;
    }

    try {
      this.bot = new Telegraf(token);
      this.logger.log('Telegram bot initialized');
    } catch (error) {
      this.logger.error(`Error initializing Telegram bot: ${error.message}`);
    }
  }

  async sendMessage(text: string) {
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!this.bot) {
      this.logger.warn(`Skip sending Telegram message: Bot not initialized. Content: ${text}`);
      return;
    }

    if (!chatId || chatId === 'YOUR_CHAT_ID') {
      this.logger.warn('TELEGRAM_CHAT_ID is not set. Cannot send message.');
      return;
    }

    try {
      await this.bot.telegram.sendMessage(chatId, text, { parse_mode: 'Markdown' });
      this.logger.log('Telegram message sent successfully');
    }
    catch (error) {
      this.logger.error(`Failed to send Telegram message: ${error.message}`);
      throw error;
    }
  }
}
