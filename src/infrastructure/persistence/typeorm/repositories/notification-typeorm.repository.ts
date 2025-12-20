import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { NotificationRepository } from '../../../../domain/repositories/notification.repository';
import { Notification, NotificationChannel, NotificationStatus } from '../../../../domain/entities/notification';
import { NotificationEntity } from '../entities/notification.entity';

@Injectable()
export class NotificationTypeOrmRepository implements NotificationRepository {
  constructor(
    @InjectRepository(NotificationEntity)
    private readonly repository: Repository<NotificationEntity>,
  ) {}

  async save(notification: Notification): Promise<Notification> {
    const partial: Partial<NotificationEntity> = {
      id: notification.id,
      restaurantId: notification.restaurantId,
      customerId: notification.customerId,
      channel: notification.channel,
      template: notification.template,
      payload: notification.payload,
      status: notification.status,
      createdAt: notification.createdAt,
      sentAt: notification.sentAt ?? null,
      failureReason: notification.failureReason ?? null,
    };

    const saved = await this.repository.save(this.repository.create(partial));
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Notification | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findPending(limit: number, restaurantId?: string): Promise<Notification[]> {
    const where: Record<string, unknown> = { status: NotificationStatus.PENDING };
    if (restaurantId) {
      where.restaurantId = restaurantId;
    }
    const entities = await this.repository.find({
      where,
      order: { createdAt: 'ASC' },
      take: limit,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByRestaurant(restaurantId: string): Promise<Notification[]> {
    const entities = await this.repository.find({ where: { restaurantId }, order: { createdAt: 'DESC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: NotificationEntity): Notification {
    return new Notification(
      entity.id,
      entity.restaurantId,
      entity.customerId ?? null,
      entity.channel as NotificationChannel,
      entity.template,
      entity.payload,
      entity.status as NotificationStatus,
      entity.createdAt,
      entity.sentAt ?? undefined,
      entity.failureReason ?? undefined,
    );
  }
}
