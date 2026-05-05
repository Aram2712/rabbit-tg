import { Injectable, Logger } from '@nestjs/common';
import type { NotificationPayload } from '../common/interfaces';
import { TelegramService } from '../telegram/telegram.service';

@Injectable()
export class ConsumerService {
  private readonly logger = new Logger(ConsumerService.name);
  private processedIds = new Set<string>();

  constructor(private readonly telegramService: TelegramService) {}

  async processNotification(data: NotificationPayload) {
    // Idempotency check
    if (this.processedIds.has(data.id)) {
      this.logger.warn(`Notification ${data.id} already processed. Skipping.`);
      return;
    }

    this.logger.log(`Processing notification: ${data.message} (${data.id})`);

    // Business Logic: Send to Telegram
    try {
      await this.telegramService.sendMessage(
        `🔔 *New Notification*\n\n` +
        `📝 *Msg:* ${data.message}\n` +
        `🆔 *ID:* \`${data.id}\`\n` +
        `⏰ *Time:* ${data.timestamp}`
      );
      
      this.processedIds.add(data.id);
      
      // Cleanup old IDs eventually
      if (this.processedIds.size > 1000) {
        const firstValue = this.processedIds.values().next().value;
        if (firstValue) this.processedIds.delete(firstValue);
      }
    } catch (error) {
      this.logger.error(`Failed to process notification ${data.id}: ${error.message}`);
      throw error;
    }
  }
}
