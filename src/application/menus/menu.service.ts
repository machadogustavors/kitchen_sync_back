import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { MenuItem, MenuItemStatus } from '../../domain/entities/menu-item';
import { Money } from '../../domain/value-objects/money.vo';
import type { MenuItemRepository } from '../../domain/repositories/menu-item.repository';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface CreateMenuItemCommand {
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  status?: MenuItemStatus;
  prepTimeMinutes: number;
  imageUrl?: string;
}

export interface UpdateMenuItemCommand {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  status?: MenuItemStatus;
  prepTimeMinutes?: number;
  imageUrl?: string;
  highlightedUntil?: Date | null;
}

@Injectable()
export class MenuService {
  constructor(
    @Inject(REPOSITORY_TOKENS.MENU_ITEM)
    private readonly menuItemRepository: MenuItemRepository,
  ) {}

  async create(command: CreateMenuItemCommand): Promise<MenuItem> {
    const now = new Date();
    const item = new MenuItem(
      randomUUID(),
      command.restaurantId,
      command.name,
      command.description,
      Money.from(command.price),
      command.category,
      command.status ?? MenuItemStatus.AVAILABLE,
      command.prepTimeMinutes,
      now,
      now,
      command.imageUrl,
    );

    return this.menuItemRepository.save(item);
  }

  async update(command: UpdateMenuItemCommand): Promise<MenuItem> {
    const item = await this.menuItemRepository.findById(command.id);

    if (!item) {
      throw new NotFoundException('Menu item not found');
    }

    item.updateDetails({
      name: command.name,
      description: command.description,
      price: command.price !== undefined ? Money.from(command.price) : undefined,
      category: command.category,
      status: command.status,
      prepTimeMinutes: command.prepTimeMinutes,
      imageUrl: command.imageUrl,
      highlightedUntil: command.highlightedUntil === null ? undefined : command.highlightedUntil,
    });

    return this.menuItemRepository.save(item);
  }

  async listByRestaurant(restaurantId: string): Promise<MenuItem[]> {
    return this.menuItemRepository.findByRestaurant(restaurantId);
  }

  async delete(restaurantId: string, id: string): Promise<void> {
    const item = await this.menuItemRepository.findById(id);
    if (!item || item.restaurantId !== restaurantId) {
      throw new NotFoundException('Menu item not found');
    }

    await this.menuItemRepository.delete(id);
  }
}
