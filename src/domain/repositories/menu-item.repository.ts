import { MenuItem } from '../entities/menu-item';

export interface MenuItemRepository {
  save(item: MenuItem): Promise<MenuItem>;
  findById(id: string): Promise<MenuItem | null>;
  findByRestaurant(restaurantId: string): Promise<MenuItem[]>;
  delete(id: string): Promise<void>;
}
