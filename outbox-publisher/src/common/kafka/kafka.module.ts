import { Global, Module } from '@nestjs/common';
import { KafkaProducer } from './kafka.producer.service';
import { KAFKA_CLIENT } from './kafka.constants';
import { KafkaClient } from './kafka.client.service';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ['.env.development.local', '.env'] }),
  ],
  providers: [KafkaProducer, { provide: KAFKA_CLIENT, useClass: KafkaClient }],
  exports: [KafkaProducer],
})
export class KafkaModule {}
