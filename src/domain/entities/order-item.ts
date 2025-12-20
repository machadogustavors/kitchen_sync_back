import { Money } from '../value-objects/money.vo';

export class OrderItem {
  constructor(
    public readonly menuItemId: string,
    public readonly name: string,
    public quantity: number,
    public unitPrice: Money,
    public notes?: string,
  ) {
    if (quantity <= 0 || !Number.isInteger(quantity)) {
      throw new Error('Quantity must be a positive integer');
    }
  }

  getSubtotal(): Money {
    return this.unitPrice.multiply(this.quantity);
  }
}
