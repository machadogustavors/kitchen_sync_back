import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from '../../infrastructure/persistence/typeorm/entities/order.entity';
import { OrderItemEntity } from '../../infrastructure/persistence/typeorm/entities/order-item.entity';
import { AnalyticsService } from '../../application/analytics/analytics.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { AnalyticsTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/analytics-typeorm.repository';
import { AnalyticsController } from '../../interfaces/http/controllers/analytics.controller';

const analyticsRepositoryProvider = {
  provide: REPOSITORY_TOKENS.ANALYTICS,
  useClass: AnalyticsTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity, OrderItemEntity])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, analyticsRepositoryProvider],
  exports: [AnalyticsService, analyticsRepositoryProvider],
})
export class AnalyticsModule {}
