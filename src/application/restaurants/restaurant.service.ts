import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Restaurant, RestaurantStatus } from '../../domain/entities/restaurant';
import type { RestaurantRepository } from '../../domain/repositories/restaurant.repository';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface CreateRestaurantCommand {
  name: string;
  description: string;
  address: string;
  phone: string;
}

export interface UpdateRestaurantCommand {
  id: string;
  name?: string;
  description?: string;
  address?: string;
  phone?: string;
  status?: RestaurantStatus;
}

@Injectable()
export class RestaurantService {
  constructor(
    @Inject(REPOSITORY_TOKENS.RESTAURANT)
    private readonly restaurantRepository: RestaurantRepository,
  ) {}

  async create(command: CreateRestaurantCommand): Promise<Restaurant> {
    const now = new Date();
    const restaurant = new Restaurant(
      randomUUID(),
      command.name,
      command.description,
      command.address,
      command.phone,
      RestaurantStatus.ACTIVE,
      now,
      now,
    );

    return this.restaurantRepository.save(restaurant);
  }

  async update(command: UpdateRestaurantCommand): Promise<Restaurant> {
    const restaurant = await this.restaurantRepository.findById(command.id);

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    restaurant.updateDetails({
      name: command.name,
      description: command.description,
      address: command.address,
      phone: command.phone,
    });

    if (command.status) {
      if (command.status === RestaurantStatus.ACTIVE) {
        restaurant.activate();
      } else if (command.status === RestaurantStatus.INACTIVE) {
        restaurant.deactivate();
      }
    }

    return this.restaurantRepository.save(restaurant);
  }

  async findById(id: string): Promise<Restaurant | null> {
    return this.restaurantRepository.findById(id);
  }

  async listActive(): Promise<Restaurant[]> {
    return this.restaurantRepository.findActive();
  }

  async listAll(): Promise<Restaurant[]> {
    return this.restaurantRepository.findAll();
  }
}
