import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { OrderRepository } from '../../domain/repositories/order.repository';
import type { MenuItemRepository } from '../../domain/repositories/menu-item.repository';
import { Order, OrderStatus, OrderType } from '../../domain/entities/order';
import { OrderItem } from '../../domain/entities/order-item';
import { Money } from '../../domain/value-objects/money.vo';
import { MenuItemStatus } from '../../domain/entities/menu-item';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface CreateOrderItemInput {
  menuItemId: string;
  quantity: number;
  notes?: string;
}

export interface CreateOrderCommand {
  restaurantId: string;
  customerId: string | null;
  orderType: OrderType;
  items: CreateOrderItemInput[];
  deliveryAddress?: string;
  notes?: string;
  scheduledFor?: Date;
  serviceFee?: number;
  deliveryFee?: number;
  discount?: number;
}

export interface UpdateOrderStatusCommand {
  orderId: string;
  status: OrderStatus;
}

@Injectable()
export class OrderService {
  constructor(
    @Inject(REPOSITORY_TOKENS.ORDER)
    private readonly orderRepository: OrderRepository,
    @Inject(REPOSITORY_TOKENS.MENU_ITEM)
    private readonly menuItemRepository: MenuItemRepository,
  ) {}

  async create(command: CreateOrderCommand): Promise<Order> {
    if (!command.items.length) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const orderItems: OrderItem[] = [];

    for (const item of command.items) {
      const menuItem = await this.menuItemRepository.findById(item.menuItemId);
      if (!menuItem) {
        throw new NotFoundException(`Menu item ${item.menuItemId} not found`);
      }
      if (menuItem.status !== MenuItemStatus.AVAILABLE) {
        throw new BadRequestException(`Menu item ${menuItem.name} is not available`);
      }
      if (menuItem.restaurantId !== command.restaurantId) {
        throw new BadRequestException('Menu item belongs to a different restaurant');
      }

      orderItems.push(
        new OrderItem(menuItem.id, menuItem.name, item.quantity, menuItem.price, item.notes),
      );
    }

    const now = new Date();
    const order = new Order(
      randomUUID(),
      command.restaurantId,
      command.customerId ?? null,
      command.orderType,
      orderItems,
      OrderStatus.PENDING,
      now,
      now,
      command.deliveryAddress,
      command.notes,
      command.scheduledFor,
      command.discount ? Money.from(command.discount) : undefined,
      command.serviceFee ? Money.from(command.serviceFee) : undefined,
      command.deliveryFee ? Money.from(command.deliveryFee) : undefined,
    );

    return this.orderRepository.save(order);
  }

  async updateStatus(command: UpdateOrderStatusCommand): Promise<Order> {
    const order = await this.orderRepository.findById(command.orderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.updateStatus(command.status);

    return this.orderRepository.save(order);
  }

  async listByRestaurant(restaurantId: string): Promise<Order[]> {
    return this.orderRepository.findByRestaurant(restaurantId);
  }

  async listOpenOrders(restaurantId: string): Promise<Order[]> {
    return this.orderRepository.findOpenOrders(restaurantId);
  }

  async findById(orderId: string): Promise<Order | null> {
    return this.orderRepository.findById(orderId);
  }
}
