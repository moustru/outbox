export type OrderStatus = 'PENDING' | 'SENT' | 'FAILED';

export interface Order {
  id: string;
  status: OrderStatus;
  created_at: string;
}
