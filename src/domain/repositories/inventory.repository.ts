import { InventoryItem } from '../entities/inventory-item';

export interface InventoryRepository {
  save(item: InventoryItem): Promise<InventoryItem>;
  findById(id: string): Promise<InventoryItem | null>;
  findByRestaurant(restaurantId: string): Promise<InventoryItem[]>;
  delete(id: string): Promise<void>;
}
