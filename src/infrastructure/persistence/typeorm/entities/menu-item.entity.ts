import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { RestaurantEntity } from './restaurant.entity';

@Entity({ name: 'menu_items' })
export class MenuItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.menuItems, { onDelete: 'CASCADE' })
  restaurant!: RestaurantEntity;

  @Column({ type: 'uuid', name: 'restaurant_id' })
  restaurantId!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  description!: string;

  @Column({ type: 'integer', name: 'price_in_cents' })
  priceInCents!: number;

  @Column({ type: 'varchar', length: 100 })
  category!: string;

  @Column({ type: 'varchar', length: 20, default: 'AVAILABLE' })
  status!: string;

  @Column({ type: 'int', name: 'prep_time_minutes', default: 0 })
  prepTimeMinutes!: number;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'image_url' })
  imageUrl?: string;

  @Column({ type: 'timestamp with time zone', nullable: true, name: 'highlighted_until' })
  highlightedUntil?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
