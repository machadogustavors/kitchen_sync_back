import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RestaurantEntity } from '../../infrastructure/persistence/typeorm/entities/restaurant.entity';
import { RestaurantService } from '../../application/restaurants/restaurant.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { RestaurantTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/restaurant-typeorm.repository';
import { RestaurantController } from '../../interfaces/http/controllers/restaurant.controller';

const restaurantRepositoryProvider = {
  provide: REPOSITORY_TOKENS.RESTAURANT,
  useClass: RestaurantTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([RestaurantEntity])],
  providers: [RestaurantService, restaurantRepositoryProvider],
  controllers: [RestaurantController],
  exports: [RestaurantService, restaurantRepositoryProvider],
})
export class RestaurantsModule {}
