import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { NotificationService } from '../../../application/notifications/notification.service';
import {
  MarkNotificationFailedDto,
  NotificationResponse,
  QueueNotificationDto,
} from '../dto/notification.dto';

@Controller('restaurants/:restaurantId/notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  async queue(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: QueueNotificationDto,
  ): Promise<NotificationResponse> {
    const notification = await this.notificationService.queue({
      restaurantId,
      customerId: dto.customerId ?? null,
      channel: dto.channel,
      template: dto.template,
      payload: dto.payload,
    });
    return NotificationResponse.fromDomain(notification);
  }

  @Get()
  async list(@Param('restaurantId') restaurantId: string): Promise<NotificationResponse[]> {
    const notifications = await this.notificationService.listByRestaurant(restaurantId);
    return notifications.map(NotificationResponse.fromDomain);
  }

  @Get('pending')
  async listPending(@Param('restaurantId') restaurantId: string): Promise<NotificationResponse[]> {
    const notifications = await this.notificationService.findPending(50, restaurantId);
    return notifications.map(NotificationResponse.fromDomain);
  }

  @Patch(':id/sent')
  async markSent(@Param('id') id: string): Promise<NotificationResponse> {
    const notification = await this.notificationService.markSent({ notificationId: id });
    return NotificationResponse.fromDomain(notification);
  }

  @Patch(':id/failed')
  async markFailed(@Param('id') id: string, @Body() dto: MarkNotificationFailedDto): Promise<NotificationResponse> {
    const notification = await this.notificationService.markFailed({ notificationId: id, reason: dto.reason });
    return NotificationResponse.fromDomain(notification);
  }
}
