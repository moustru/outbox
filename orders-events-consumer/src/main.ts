import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { logLevel } from 'kafkajs';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'orders-events-consumer',
          brokers: [process.env.KAFKA_BROKER!],
          logLevel: logLevel.NOTHING,
        },
        consumer: {
          groupId: 'orders-events-consumer-group',
        },
      },
    },
  );

  await app.listen();
}

void bootstrap();
