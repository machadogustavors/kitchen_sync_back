import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { InventoryRepository } from '../../domain/repositories/inventory.repository';
import { InventoryItem, InventoryUnit } from '../../domain/entities/inventory-item';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface RegisterInventoryItemCommand {
  restaurantId: string;
  name: string;
  quantity: number;
  unit: InventoryUnit;
  minThreshold: number;
  fifoEnabled?: boolean;
  batchCode?: string;
  expiresAt?: Date;
}

export interface AdjustInventoryCommand {
  id: string;
  restaurantId: string;
  amount: number;
}

@Injectable()
export class InventoryService {
  constructor(
    @Inject(REPOSITORY_TOKENS.INVENTORY)
    private readonly inventoryRepository: InventoryRepository,
  ) {}

  async register(command: RegisterInventoryItemCommand): Promise<InventoryItem> {
    const now = new Date();
    const item = new InventoryItem(
      randomUUID(),
      command.restaurantId,
      command.name,
      command.quantity,
      command.unit,
      command.minThreshold,
      now,
      now,
      command.fifoEnabled ?? true,
      command.batchCode,
      command.expiresAt,
    );

    return this.inventoryRepository.save(item);
  }

  async increaseStock(command: AdjustInventoryCommand): Promise<InventoryItem> {
    const item = await this.getOwnedItem(command.id, command.restaurantId);
    item.increase(command.amount);
    return this.inventoryRepository.save(item);
  }

  async decreaseStock(command: AdjustInventoryCommand): Promise<InventoryItem> {
    const item = await this.getOwnedItem(command.id, command.restaurantId);
    item.decrease(command.amount);
    return this.inventoryRepository.save(item);
  }

  async listByRestaurant(restaurantId: string): Promise<InventoryItem[]> {
    return this.inventoryRepository.findByRestaurant(restaurantId);
  }

  private async getOwnedItem(id: string, restaurantId: string): Promise<InventoryItem> {
    const item = await this.inventoryRepository.findById(id);
    if (!item || item.restaurantId !== restaurantId) {
      throw new NotFoundException('Inventory item not found');
    }
    return item;
  }
}
