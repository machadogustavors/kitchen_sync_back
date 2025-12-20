import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { RestaurantService } from '../../../application/restaurants/restaurant.service';
import { CreateRestaurantDto, RestaurantResponse, UpdateRestaurantDto } from '../dto/restaurant.dto';

@Controller('restaurants')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post()
  async create(@Body() dto: CreateRestaurantDto): Promise<RestaurantResponse> {
    const restaurant = await this.restaurantService.create(dto);
    return RestaurantResponse.fromDomain(restaurant);
  }

  @Get()
  async list(): Promise<RestaurantResponse[]> {
    const restaurants = await this.restaurantService.listAll();
    return restaurants.map(RestaurantResponse.fromDomain);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<RestaurantResponse> {
    const restaurant = await this.restaurantService.findById(id);
    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }
    return RestaurantResponse.fromDomain(restaurant);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateRestaurantDto): Promise<RestaurantResponse> {
    const restaurant = await this.restaurantService.update({ id, ...dto });
    return RestaurantResponse.fromDomain(restaurant);
  }
}
