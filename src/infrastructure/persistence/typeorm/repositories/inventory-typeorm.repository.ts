import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { InventoryRepository } from '../../../../domain/repositories/inventory.repository';
import { InventoryItem, InventoryUnit } from '../../../../domain/entities/inventory-item';
import { InventoryItemEntity } from '../entities/inventory-item.entity';

@Injectable()
export class InventoryTypeOrmRepository implements InventoryRepository {
  constructor(
    @InjectRepository(InventoryItemEntity)
    private readonly repository: Repository<InventoryItemEntity>,
  ) {}

  async save(item: InventoryItem): Promise<InventoryItem> {
    const partialEntity: Partial<InventoryItemEntity> = {
      id: item.id,
      restaurantId: item.restaurantId,
      name: item.name,
      quantity: item.quantity,
      unit: item.unit,
      minThreshold: item.minThreshold,
      fifoEnabled: item.fifoEnabled,
      batchCode: item.batchCode ?? null,
      expiresAt: item.expiresAt ?? null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    };

    const saved = await this.repository.save(this.repository.create(partialEntity));
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<InventoryItem | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRestaurant(restaurantId: string): Promise<InventoryItem[]> {
    const entities = await this.repository.find({ where: { restaurantId }, order: { name: 'ASC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private toDomain(entity: InventoryItemEntity): InventoryItem {
    return new InventoryItem(
      entity.id,
      entity.restaurantId,
      entity.name,
      Number(entity.quantity),
      entity.unit as InventoryUnit,
      Number(entity.minThreshold),
      entity.createdAt,
      entity.updatedAt,
      entity.fifoEnabled,
      entity.batchCode ?? undefined,
      entity.expiresAt ?? undefined,
    );
  }
}
