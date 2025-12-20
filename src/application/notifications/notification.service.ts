import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { NotificationRepository } from '../../domain/repositories/notification.repository';
import { Notification, NotificationChannel, NotificationStatus } from '../../domain/entities/notification';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface QueueNotificationCommand {
  restaurantId: string;
  customerId: string | null;
  channel: NotificationChannel;
  template: string;
  payload: Record<string, unknown>;
}

export interface MarkNotificationSentCommand {
  notificationId: string;
}

export interface MarkNotificationFailedCommand {
  notificationId: string;
  reason: string;
}

@Injectable()
export class NotificationService {
  constructor(
    @Inject(REPOSITORY_TOKENS.NOTIFICATION)
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async queue(command: QueueNotificationCommand): Promise<Notification> {
    const notification = new Notification(
      randomUUID(),
      command.restaurantId,
      command.customerId,
      command.channel,
      command.template,
      command.payload,
    );

    return this.notificationRepository.save(notification);
  }

  async markSent(command: MarkNotificationSentCommand): Promise<Notification> {
    const notification = await this.getNotification(command.notificationId);
    notification.markSent();
    return this.notificationRepository.save(notification);
  }

  async markFailed(command: MarkNotificationFailedCommand): Promise<Notification> {
    const notification = await this.getNotification(command.notificationId);
    notification.markFailed(command.reason);
    return this.notificationRepository.save(notification);
  }

  async findPending(limit = 50, restaurantId?: string): Promise<Notification[]> {
    return this.notificationRepository.findPending(limit, restaurantId);
  }

  async listByRestaurant(restaurantId: string): Promise<Notification[]> {
    return this.notificationRepository.findByRestaurant(restaurantId);
  }

  private async getNotification(id: string): Promise<Notification> {
    const notification = await this.notificationRepository.findById(id);
    if (!notification) {
      throw new NotFoundException('Notification not found');
    }
    return notification;
  }
}
