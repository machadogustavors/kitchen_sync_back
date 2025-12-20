import { Money } from '../value-objects/money.vo';
import { OrderItem } from './order-item';

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  IN_KITCHEN = 'IN_KITCHEN',
  READY = 'READY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum OrderType {
  DINE_IN = 'DINE_IN',
  TAKEAWAY = 'TAKEAWAY',
  DELIVERY = 'DELIVERY',
}

export class Order {
  private discount: Money;
  private serviceFee: Money;
  private deliveryFee: Money;

  constructor(
    public readonly id: string,
    public readonly restaurantId: string,
  public readonly customerId: string | null,
    public readonly orderType: OrderType,
    public readonly items: OrderItem[],
    public status: OrderStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deliveryAddress?: string,
    public notes?: string,
    public scheduledFor?: Date,
    discount?: Money,
    serviceFee?: Money,
    deliveryFee?: Money,
  ) {
    if (!items.length) {
  throw new Error('Orders require at least one item');
    }

    this.discount = discount ?? Money.from(0);
    this.serviceFee = serviceFee ?? Money.from(0);
    this.deliveryFee = deliveryFee ?? Money.from(0);
  }

  get subtotal(): Money {
    return this.items
      .map((item) => item.getSubtotal())
      .reduce((acc, subtotal) => acc.add(subtotal), Money.from(0));
  }

  get total(): Money {
    return this.subtotal
      .add(this.serviceFee)
      .add(this.deliveryFee)
      .subtract(this.discount);
  }

  getDiscount(): Money {
    return this.discount;
  }

  getServiceFee(): Money {
    return this.serviceFee;
  }

  getDeliveryFee(): Money {
    return this.deliveryFee;
  }

  applyDiscount(amount: Money): void {
    if (amount.toCents() > this.subtotal.toCents()) {
      throw new Error('Discount cannot exceed subtotal');
    }
    this.discount = amount;
    this.touch();
  }

  updateServiceFee(amount: Money): void {
    this.serviceFee = amount;
    this.touch();
  }

  updateDeliveryFee(amount: Money): void {
    this.deliveryFee = amount;
    this.touch();
  }

  updateStatus(next: OrderStatus): void {
    const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
      [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
      [OrderStatus.CONFIRMED]: [OrderStatus.IN_KITCHEN, OrderStatus.CANCELLED],
      [OrderStatus.IN_KITCHEN]: [OrderStatus.READY, OrderStatus.CANCELLED],
      [OrderStatus.READY]: [OrderStatus.COMPLETED, OrderStatus.CANCELLED],
      [OrderStatus.COMPLETED]: [],
      [OrderStatus.CANCELLED]: [],
    };

    if (!allowedTransitions[this.status].includes(next)) {
      throw new Error(`Transition from ${this.status} to ${next} is not allowed`);
    }

    this.status = next;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
