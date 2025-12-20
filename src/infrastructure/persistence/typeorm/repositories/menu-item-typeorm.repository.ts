import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuItemEntity } from '../entities/menu-item.entity';
import { MenuItem, MenuItemStatus } from '../../../../domain/entities/menu-item';
import type { MenuItemRepository } from '../../../../domain/repositories/menu-item.repository';
import { Money } from '../../../../domain/value-objects/money.vo';

@Injectable()
export class MenuItemTypeOrmRepository implements MenuItemRepository {
  constructor(
    @InjectRepository(MenuItemEntity)
    private readonly repository: Repository<MenuItemEntity>,
  ) {}

  async save(item: MenuItem): Promise<MenuItem> {
    const entity = this.repository.create({
      id: item.id,
      restaurantId: item.restaurantId,
      name: item.name,
      description: item.description,
      priceInCents: item.price.toCents(),
      category: item.category,
      status: item.status,
      prepTimeMinutes: item.prepTimeMinutes,
      imageUrl: item.imageUrl,
      highlightedUntil: item.highlightedUntil,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<MenuItem | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRestaurant(restaurantId: string): Promise<MenuItem[]> {
    const entities = await this.repository.find({ where: { restaurantId }, order: { name: 'ASC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private toDomain(entity: MenuItemEntity): MenuItem {
    return new MenuItem(
      entity.id,
      entity.restaurantId,
      entity.name,
      entity.description,
      Money.fromCents(entity.priceInCents),
      entity.category,
      entity.status as MenuItemStatus,
      entity.prepTimeMinutes,
      entity.createdAt,
      entity.updatedAt,
      entity.imageUrl ?? undefined,
      entity.highlightedUntil ?? undefined,
    );
  }
}
