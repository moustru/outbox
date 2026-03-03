import { OrderModel } from './models/order.model';
import { ORDER_REPOSITORY } from './order.constants';

export const OrderProvider = {
  provide: ORDER_REPOSITORY,
  useValue: OrderModel,
};
