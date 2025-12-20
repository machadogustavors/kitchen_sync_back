import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from '../../infrastructure/persistence/typeorm/entities/order.entity';
import { OrderItemEntity } from '../../infrastructure/persistence/typeorm/entities/order-item.entity';
import { OrderService } from '../../application/orders/order.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { OrderTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/order-typeorm.repository';
import { OrderController } from '../../interfaces/http/controllers/order.controller';
import { MenusModule } from '../menus/menus.module';

const orderRepositoryProvider = {
  provide: REPOSITORY_TOKENS.ORDER,
  useClass: OrderTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity, OrderItemEntity]), MenusModule],
  controllers: [OrderController],
  providers: [OrderService, orderRepositoryProvider],
  exports: [OrderService, orderRepositoryProvider],
})
export class OrdersModule {}
