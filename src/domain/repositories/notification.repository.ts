import { Notification } from '../entities/notification';

export interface NotificationRepository {
  save(notification: Notification): Promise<Notification>;
  findById(id: string): Promise<Notification | null>;
  findPending(limit: number, restaurantId?: string): Promise<Notification[]>;
  findByRestaurant(restaurantId: string): Promise<Notification[]>;
}
