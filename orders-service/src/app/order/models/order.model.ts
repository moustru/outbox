import {
  Column,
  DataType,
  IsUUID,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import type { OrderStatus } from '../interfaces/order.interface';

@Table({
  tableName: 'outbox',
  timestamps: false,
})
export class OrderModel extends Model {
  @PrimaryKey
  @IsUUID(4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @Column
  status: OrderStatus;
}
