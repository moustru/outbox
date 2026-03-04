import { Inject, Injectable, Logger } from '@nestjs/common';
import { ORDER_REPOSITORY } from './order/order.constants';
import { OrderModel } from './order/order.model';
import { KafkaProducer } from 'src/common/kafka/kafka.producer.service';
import { Interval } from '@nestjs/schedule';

@Injectable()
export class AppService {
  private logger = new Logger();

  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: typeof OrderModel,

    private readonly kafkaProducer: KafkaProducer,
  ) {
    this.logger.log('Сервис запущен');
  }

  @Interval(5000)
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
        await this.kafkaProducer.send({
          topic: 'orders.events',
          message: e.id,
        });

        await this.orderRepository.update(
          { id: e.id, status: 'SENT' },
          { where: { id: e.id } },
        );

        this.logger.log(`Событие ${e.id} успешно отправлено`);
      } catch (error) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        this.logger.error(`Ошибка отправки события: ${error.message}`);
        throw error;
      }
    }
  }
}
