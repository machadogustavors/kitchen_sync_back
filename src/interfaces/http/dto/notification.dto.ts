import { IsEnum, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';
import { Notification, NotificationChannel, NotificationStatus } from '../../../domain/entities/notification';

export class QueueNotificationDto {
  @IsOptional()
  @IsString()
  customerId?: string | null;

  @IsEnum(NotificationChannel)
  channel!: NotificationChannel;

  @IsString()
  @IsNotEmpty()
  template!: string;

  @IsObject()
  payload!: Record<string, unknown>;
}

export class MarkNotificationFailedDto {
  @IsString()
  @IsNotEmpty()
  reason!: string;
}

export class NotificationResponse {
  id!: string;
  restaurantId!: string;
  customerId!: string | null;
  channel!: NotificationChannel;
  template!: string;
  payload!: Record<string, unknown>;
  status!: NotificationStatus;
  createdAt!: Date;
  sentAt?: Date;
  failureReason?: string;

  static fromDomain(notification: Notification): NotificationResponse {
    const response = new NotificationResponse();
    response.id = notification.id;
    response.restaurantId = notification.restaurantId;
    response.customerId = notification.customerId;
    response.channel = notification.channel;
    response.template = notification.template;
    response.payload = notification.payload;
    response.status = notification.status;
    response.createdAt = notification.createdAt;
    response.sentAt = notification.sentAt;
    response.failureReason = notification.failureReason;
    return response;
  }
}
