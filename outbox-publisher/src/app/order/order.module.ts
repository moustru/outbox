import { Module } from '@nestjs/common';
import { OrderProvider } from './order.provider';

@Module({
  providers: [OrderProvider],
  exports: [OrderProvider],
})
export class OrderModule {}
