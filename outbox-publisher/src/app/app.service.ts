import { Inject, Injectable, Logger } from '@nestjs/common';
import { ORDER_REPOSITORY } from './order/order.constants';
import { OrderModel } from './order/order.model';

@Injectable()
export class AppService {
  private logger = new Logger();

  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: typeof OrderModel,
  ) {}

  async publish() {
    const events = await this.orderRepository.findAll({
      where: { status: 'PENDING' },
    });

    if (!events?.length) {
      this.logger.log('Новых событий нет');
      return;
    }

    for (const e of events) {
      try {
        // ...отправляем в Kafka

        await this.orderRepository.update(
          { id: e.id, status: 'SENT' },
          { where: { id: e.id } },
        );
      } catch (error) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        this.logger.error(`Ошибка отправки события: ${error.message}`);
        throw error;
      }
    }
  }
}
