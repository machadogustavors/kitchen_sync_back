import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { OrderEntity } from '../entities/order.entity';
import { OrderItemEntity } from '../entities/order-item.entity';
import { Order, OrderStatus, OrderType } from '../../../../domain/entities/order';
import { OrderItem } from '../../../../domain/entities/order-item';
import type { OrderRepository } from '../../../../domain/repositories/order.repository';
import { Money } from '../../../../domain/value-objects/money.vo';

@Injectable()
export class OrderTypeOrmRepository implements OrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly repository: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly itemRepository: Repository<OrderItemEntity>,
  ) {}

  async save(order: Order): Promise<Order> {
    const existing = await this.repository.findOne({ where: { id: order.id }, relations: { items: true } });

    if (!existing) {
      const entity = this.repository.create({
        id: order.id,
        restaurantId: order.restaurantId,
        customerId: order.customerId,
        orderType: order.orderType,
        status: order.status,
        deliveryAddress: order.deliveryAddress,
        notes: order.notes,
        scheduledFor: order.scheduledFor,
        discountInCents: order.getDiscount().toCents(),
        serviceFeeInCents: order.getServiceFee().toCents(),
        deliveryFeeInCents: order.getDeliveryFee().toCents(),
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        items: order.items.map((item) =>
          this.itemRepository.create({
            menuItemId: item.menuItemId,
            itemName: item.name,
            quantity: item.quantity,
            unitPriceInCents: item.unitPrice.toCents(),
            notes: item.notes,
          }),
        ),
      });

      const saved = await this.repository.save(entity);
      return this.toDomain(await this.repository.findOneOrFail({ where: { id: saved.id }, relations: { items: true } }));
    }

    existing.status = order.status;
    existing.deliveryAddress = order.deliveryAddress;
    existing.notes = order.notes;
    existing.scheduledFor = order.scheduledFor;
    existing.discountInCents = order.getDiscount().toCents();
    existing.serviceFeeInCents = order.getServiceFee().toCents();
    existing.deliveryFeeInCents = order.getDeliveryFee().toCents();
    existing.updatedAt = order.updatedAt;

    const saved = await this.repository.save(existing);
    return this.toDomain(await this.repository.findOneOrFail({ where: { id: saved.id }, relations: { items: true } }));
  }

  async findById(id: string): Promise<Order | null> {
    const entity = await this.repository.findOne({ where: { id }, relations: { items: true } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRestaurant(restaurantId: string): Promise<Order[]> {
    const entities = await this.repository.find({
      where: { restaurantId },
      relations: { items: true },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findOpenOrders(restaurantId: string): Promise<Order[]> {
    const openStatuses = [
      OrderStatus.PENDING,
      OrderStatus.CONFIRMED,
      OrderStatus.IN_KITCHEN,
      OrderStatus.READY,
    ];
    const entities = await this.repository.find({
      where: { restaurantId, status: In(openStatuses) },
      relations: { items: true },
      order: { createdAt: 'ASC' },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: OrderEntity): Order {
    const items = (entity.items ?? []).map(
      (item) => new OrderItem(item.menuItemId ?? 'UNKNOWN', item.itemName, item.quantity, Money.fromCents(item.unitPriceInCents), item.notes),
    );

    return new Order(
      entity.id,
      entity.restaurantId,
  entity.customerId ?? null,
      entity.orderType as OrderType,
      items,
      entity.status as OrderStatus,
      entity.createdAt,
      entity.updatedAt,
      entity.deliveryAddress ?? undefined,
      entity.notes ?? undefined,
      entity.scheduledFor ?? undefined,
      Money.fromCents(entity.discountInCents),
      Money.fromCents(entity.serviceFeeInCents),
      Money.fromCents(entity.deliveryFeeInCents),
    );
  }
}
