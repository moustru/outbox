import { Module } from '@nestjs/common';
import { OrderModule } from './order/order.module';
import { DbModule } from 'src/common/db/db.module';

@Module({
  imports: [DbModule, OrderModule],
})
export class AppModule {}
