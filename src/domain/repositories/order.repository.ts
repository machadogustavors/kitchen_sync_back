import { Order } from '../entities/order';

export interface OrderRepository {
  save(order: Order): Promise<Order>;
  findById(id: string): Promise<Order | null>;
  findByRestaurant(restaurantId: string): Promise<Order[]>;
  findOpenOrders(restaurantId: string): Promise<Order[]>;
}
