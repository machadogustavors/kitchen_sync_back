import { Restaurant } from '../entities/restaurant';

export interface RestaurantRepository {
  save(restaurant: Restaurant): Promise<Restaurant>;
  findById(id: string): Promise<Restaurant | null>;
  findAll(): Promise<Restaurant[]>;
  findActive(): Promise<Restaurant[]>;
}
