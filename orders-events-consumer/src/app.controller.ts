import { Controller, Logger } from '@nestjs/common';
import {
  Ctx,
  EventPattern,
  KafkaContext,
  Payload,
} from '@nestjs/microservices';

@Controller()
export class AppController {
  private logger = new Logger();

  @EventPattern('orders.events')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/require-await
  async handleOrderCreated(@Payload() message: any, @Ctx() ctx: KafkaContext) {
    this.logger.log('Новое событие!' + message);
  }
}
