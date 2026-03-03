import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { OrderProvider } from './order.provider';

@Module({
  controllers: [OrderController],
  providers: [OrderService, OrderProvider],
})
export class OrderModule {}
