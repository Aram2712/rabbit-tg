import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { ConsumerService } from './consumer.service';
import type { NotificationPayload } from '../common/interfaces';

@Controller()
export class ConsumerController {
  private readonly logger = new Logger(ConsumerController.name);

  constructor(private readonly consumerService: ConsumerService) {}

  @EventPattern('notification_created')
  async handleNotification(
    @Payload() data: NotificationPayload,
    @Ctx() context: RmqContext
  ) {
    this.logger.log(`Received notification: ${data.id}`);

    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    try {
      await this.consumerService.processNotification(data);
    }
    catch (error) {
      this.logger.error(`Error processing notification ${data.id}: ${error.message}`);
    }
  }
}
