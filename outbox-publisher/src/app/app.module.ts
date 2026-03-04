import { Module } from '@nestjs/common';
import { DbModule } from 'src/common/db/db.module';
import { AppService } from './app.service';
import { KafkaModule } from 'src/common/kafka/kafka.module';
import { OrderModule } from './order/order.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [DbModule, KafkaModule, OrderModule, ScheduleModule.forRoot()],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
