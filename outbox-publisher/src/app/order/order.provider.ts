import { ORDER_REPOSITORY } from './order.constants';
import { OrderModel } from './order.model';

export const OrderProvider = {
  provide: ORDER_REPOSITORY,
  useValue: OrderModel,
};
