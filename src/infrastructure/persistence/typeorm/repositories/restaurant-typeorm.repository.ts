import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RestaurantEntity } from '../entities/restaurant.entity';
import { Restaurant, RestaurantStatus } from '../../../../domain/entities/restaurant';
import type { RestaurantRepository } from '../../../../domain/repositories/restaurant.repository';

@Injectable()
export class RestaurantTypeOrmRepository implements RestaurantRepository {
  constructor(
    @InjectRepository(RestaurantEntity)
    private readonly repository: Repository<RestaurantEntity>,
  ) {}

  async save(restaurant: Restaurant): Promise<Restaurant> {
    const entity = this.repository.create({
      id: restaurant.id,
      name: restaurant.name,
      description: restaurant.description,
      address: restaurant.address,
      phone: restaurant.phone,
      status: restaurant.status,
      createdAt: restaurant.createdAt,
      updatedAt: restaurant.updatedAt,
    });

    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Restaurant | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Restaurant[]> {
    const entities = await this.repository.find({ order: { name: 'ASC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findActive(): Promise<Restaurant[]> {
    const entities = await this.repository.find({ where: { status: RestaurantStatus.ACTIVE }, order: { name: 'ASC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: RestaurantEntity): Restaurant {
    return new Restaurant(
      entity.id,
      entity.name,
      entity.description,
      entity.address,
      entity.phone,
      entity.status as RestaurantStatus,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}
