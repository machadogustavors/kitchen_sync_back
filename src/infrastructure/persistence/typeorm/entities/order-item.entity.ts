import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OrderEntity } from './order.entity';
import { MenuItemEntity } from './menu-item.entity';

@Entity({ name: 'order_items' })
export class OrderItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => OrderEntity, (order) => order.items, { onDelete: 'CASCADE' })
  order!: OrderEntity;

  @Column({ type: 'uuid', name: 'order_id' })
  orderId!: string;

  @ManyToOne(() => MenuItemEntity, { onDelete: 'SET NULL', nullable: true })
  menuItem?: MenuItemEntity | null;

  @Column({ type: 'uuid', name: 'menu_item_id', nullable: true })
  menuItemId?: string | null;

  @Column({ type: 'varchar', length: 150, name: 'item_name' })
  itemName!: string;

  @Column({ type: 'integer' })
  quantity!: number;

  @Column({ type: 'integer', name: 'unit_price_in_cents' })
  unitPriceInCents!: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
