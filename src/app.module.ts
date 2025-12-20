import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import configuration from './config/configuration';
import { validationSchema } from './config/validation';
import { RestaurantsModule } from './modules/restaurants/restaurants.module';
import { MenusModule } from './modules/menus/menus.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { CustomersModule } from './modules/customers/customers.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { RestaurantEntity } from './infrastructure/persistence/typeorm/entities/restaurant.entity';
import { MenuItemEntity } from './infrastructure/persistence/typeorm/entities/menu-item.entity';
import { OrderEntity } from './infrastructure/persistence/typeorm/entities/order.entity';
import { OrderItemEntity } from './infrastructure/persistence/typeorm/entities/order-item.entity';
import { PaymentEntity } from './infrastructure/persistence/typeorm/entities/payment.entity';
import { CustomerEntity } from './infrastructure/persistence/typeorm/entities/customer.entity';
import { InventoryItemEntity } from './infrastructure/persistence/typeorm/entities/inventory-item.entity';
import { NotificationEntity } from './infrastructure/persistence/typeorm/entities/notification.entity';
import { UserEntity } from './infrastructure/persistence/typeorm/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('database.url');
        return {
          type: 'postgres',
          url: databaseUrl,
          host: databaseUrl ? undefined : configService.get<string>('database.host'),
          port: databaseUrl ? undefined : configService.get<number>('database.port'),
          username: databaseUrl ? undefined : configService.get<string>('database.username'),
          password: databaseUrl ? undefined : configService.get<string>('database.password'),
          database: databaseUrl ? undefined : configService.get<string>('database.name'),
          entities: [
            RestaurantEntity,
            MenuItemEntity,
            OrderEntity,
            OrderItemEntity,
            PaymentEntity,
            CustomerEntity,
            InventoryItemEntity,
            NotificationEntity,
            UserEntity,
          ],
          synchronize: configService.get<boolean>('database.synchronize'),
          logging: false,
        };
      },
    }),
    RestaurantsModule,
    MenusModule,
    OrdersModule,
    PaymentsModule,
    CustomersModule,
    InventoryModule,
    AnalyticsModule,
    NotificationsModule,
    AuthModule,
    HealthModule,
  ],
})
export class AppModule {}
