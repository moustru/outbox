import {
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { Producer } from 'kafkajs';
import { KAFKA_CLIENT } from './kafka.constants';
import { KafkaClient } from './kafka.client.service';

@Injectable()
export class KafkaProducer implements OnModuleInit, OnModuleDestroy {
  private producer: Producer;

  constructor(@Inject(KAFKA_CLIENT) private readonly kafkaClient: KafkaClient) {
    this.producer = kafkaClient.producer();
  }

  async onModuleInit() {
    try {
      await this.producer.connect();
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(
          `Failed to connect to Kafka as Producer: ${error.message}`,
        );
      }
      throw new Error(
        `Failed to connect to Kafka as Producer: ${String(error)}`,
      );
    }
  }

  async send({ topic, message }: { topic: string; message: string }) {
    await this.producer.send({
      topic,
      messages: [{ key: message, value: message }],
    });
  }

  async onModuleDestroy() {
    await this.producer.disconnect();
  }
}
