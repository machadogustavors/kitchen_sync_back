import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { RestaurantEntity } from './restaurant.entity';
import { CustomerEntity } from './customer.entity';
import { OrderItemEntity } from './order-item.entity';
import { PaymentEntity } from './payment.entity';

@Entity({ name: 'orders' })
export class OrderEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.orders, { onDelete: 'CASCADE' })
  restaurant!: RestaurantEntity;

  @Column({ type: 'uuid', name: 'restaurant_id' })
  restaurantId!: string;

  @ManyToOne(() => CustomerEntity, (customer) => customer.orders, { nullable: true, onDelete: 'SET NULL' })
  customer?: CustomerEntity | null;

  @Column({ type: 'uuid', name: 'customer_id', nullable: true })
  customerId?: string | null;

  @Column({ type: 'varchar', length: 20, name: 'order_type' })
  orderType!: string;

  @Column({ type: 'varchar', length: 20 })
  status!: string;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'delivery_address' })
  deliveryAddress?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'timestamp with time zone', nullable: true, name: 'scheduled_for' })
  scheduledFor?: Date;

  @Column({ type: 'integer', name: 'discount_in_cents', default: 0 })
  discountInCents!: number;

  @Column({ type: 'integer', name: 'service_fee_in_cents', default: 0 })
  serviceFeeInCents!: number;

  @Column({ type: 'integer', name: 'delivery_fee_in_cents', default: 0 })
  deliveryFeeInCents!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => OrderItemEntity, (item: OrderItemEntity) => item.order, { cascade: true })
  items?: OrderItemEntity[];

  @OneToMany(() => PaymentEntity, (payment: PaymentEntity) => payment.order)
  payments?: PaymentEntity[];
}
