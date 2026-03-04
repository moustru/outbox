import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Kafka } from 'kafkajs';

@Injectable()
export class KafkaClient {
  private readonly kafka: Kafka;

  constructor(private readonly configService: ConfigService) {
    this.kafka = new Kafka({
      clientId: 'outbox-publisher',
      brokers: [configService.getOrThrow('KAFKA_BROKER')],
    });
  }

  producer() {
    return this.kafka.producer();
  }
}
