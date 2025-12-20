import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RestaurantEntity } from './restaurant.entity';
import { CustomerEntity } from './customer.entity';

@Entity({ name: 'notifications' })
export class NotificationEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.notifications, { onDelete: 'CASCADE' })
  restaurant!: RestaurantEntity;

  @Column({ type: 'uuid', name: 'restaurant_id' })
  restaurantId!: string;

  @ManyToOne(() => CustomerEntity, (customer) => customer.notifications, { nullable: true, onDelete: 'SET NULL' })
  customer?: CustomerEntity | null;

  @Column({ type: 'uuid', name: 'customer_id', nullable: true })
  customerId?: string | null;

  @Column({ type: 'varchar', length: 20 })
  channel!: string;

  @Column({ type: 'varchar', length: 100 })
  template!: string;

  @Column({ type: 'jsonb' })
  payload!: Record<string, unknown>;

  @Column({ type: 'varchar', length: 20 })
  status!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @Column({ type: 'timestamp with time zone', nullable: true, name: 'sent_at' })
  sentAt?: Date | null;

  @Column({ type: 'text', nullable: true, name: 'failure_reason' })
  failureReason?: string | null;
}
