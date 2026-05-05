import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';
import type { NotificationPayload } from '../common/interfaces';

@Injectable()
export class ProducerService {
  private readonly logger = new Logger(ProducerService.name);

  constructor(
    @Inject('NOTIFICATIONS_SERVICE') private client: ClientProxy
  ) {}

  async sendNotification(message: string, id?: string) {
    const payload: NotificationPayload = {
      id: id || uuidv4(),
      message,
      timestamp: new Date().toISOString(),
    };

    try {
      this.logger.log(`Sending message with ID: ${payload.id}`);
      // Using emit to send event without waiting for response
      await this.client.emit('notification_created', payload).toPromise();
      return { success: true, ...payload };
    } catch (error) {
      this.logger.error(`Failed to send message: ${error.message}`);
      throw error;
    }
  }
}
