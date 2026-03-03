import { Inject, Injectable } from '@nestjs/common';
import { ORDER_REPOSITORY } from './order.constants';
import { OrderModel } from './models/order.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OrderService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: typeof OrderModel,
  ) {}

  async create() {
    const id = uuidv4();

    await this.orderRepository.create({
      id,
      status: 'PENDING',
    });

    return 'OK';
  }
}
