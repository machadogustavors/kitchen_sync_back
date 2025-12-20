import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { MenuItemEntity } from './menu-item.entity';
import { OrderEntity } from './order.entity';
import { CustomerEntity } from './customer.entity';
import { InventoryItemEntity } from './inventory-item.entity';
import { UserEntity } from './user.entity';
import { NotificationEntity } from './notification.entity';

@Entity({ name: 'restaurants' })
export class RestaurantEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  description!: string;

  @Column({ type: 'varchar', length: 255 })
  address!: string;

  @Column({ type: 'varchar', length: 20 })
  phone!: string;

  @Column({ type: 'varchar', length: 20, default: 'ACTIVE' })
  status!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => MenuItemEntity, (menuItem: MenuItemEntity) => menuItem.restaurant)
  menuItems?: MenuItemEntity[];

  @OneToMany(() => OrderEntity, (order: OrderEntity) => order.restaurant)
  orders?: OrderEntity[];

  @OneToMany(() => CustomerEntity, (customer: CustomerEntity) => customer.restaurant)
  customers?: CustomerEntity[];

  @OneToMany(() => InventoryItemEntity, (item: InventoryItemEntity) => item.restaurant)
  inventory?: InventoryItemEntity[];

  @OneToMany(() => UserEntity, (user: UserEntity) => user.restaurant)
  users?: UserEntity[];

  @OneToMany(() => NotificationEntity, (notification: NotificationEntity) => notification.restaurant)
  notifications?: NotificationEntity[];
}
