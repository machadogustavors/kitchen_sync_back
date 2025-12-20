import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { RestaurantEntity } from './restaurant.entity';
import { OrderEntity } from './order.entity';
import { NotificationEntity } from './notification.entity';

@Entity({ name: 'customers' })
export class CustomerEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.customers, { onDelete: 'CASCADE' })
  restaurant!: RestaurantEntity;

  @Column({ type: 'uuid', name: 'restaurant_id' })
  restaurantId!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'varchar', length: 150 })
  email!: string;

  @Column({ type: 'varchar', length: 20 })
  phone!: string;

  @Column({ type: 'date', nullable: true, name: 'birth_date' })
  birthDate?: Date | null;

  @Column({ type: 'int', name: 'loyalty_points', default: 0 })
  loyaltyPoints!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => OrderEntity, (order: OrderEntity) => order.customer)
  orders?: OrderEntity[];

  @OneToMany(() => NotificationEntity, (notification: NotificationEntity) => notification.customer)
  notifications?: NotificationEntity[];
}
