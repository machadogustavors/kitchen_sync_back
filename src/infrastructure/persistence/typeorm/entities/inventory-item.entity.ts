import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { RestaurantEntity } from './restaurant.entity';

@Entity({ name: 'inventory_items' })
export class InventoryItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.inventory, { onDelete: 'CASCADE' })
  restaurant!: RestaurantEntity;

  @Column({ type: 'uuid', name: 'restaurant_id' })
  restaurantId!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'decimal', precision: 12, scale: 3 })
  quantity!: number;

  @Column({ type: 'varchar', length: 20 })
  unit!: string;

  @Column({ type: 'decimal', precision: 12, scale: 3, name: 'min_threshold' })
  minThreshold!: number;

  @Column({ type: 'boolean', name: 'fifo_enabled', default: true })
  fifoEnabled!: boolean;

  @Column({ type: 'varchar', length: 100, nullable: true, name: 'batch_code' })
  batchCode?: string | null;

  @Column({ type: 'timestamp with time zone', nullable: true, name: 'expires_at' })
  expiresAt?: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
