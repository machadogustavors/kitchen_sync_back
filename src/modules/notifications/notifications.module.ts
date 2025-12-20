import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from '../../infrastructure/persistence/typeorm/entities/notification.entity';
import { NotificationService } from '../../application/notifications/notification.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { NotificationTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/notification-typeorm.repository';
import { NotificationController } from '../../interfaces/http/controllers/notification.controller';

const notificationRepositoryProvider = {
  provide: REPOSITORY_TOKENS.NOTIFICATION,
  useClass: NotificationTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([NotificationEntity])],
  controllers: [NotificationController],
  providers: [NotificationService, notificationRepositoryProvider],
  exports: [NotificationService, notificationRepositoryProvider],
})
export class NotificationsModule {}
