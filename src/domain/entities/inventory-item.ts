export enum InventoryUnit {
  UNIT = 'UNIT',
  KILOGRAM = 'KILOGRAM',
  LITER = 'LITER',
  GRAM = 'GRAM',
  MILLILITER = 'MILLILITER',
}

export class InventoryItem {
  constructor(
    public readonly id: string,
    public readonly restaurantId: string,
    public name: string,
    public quantity: number,
    public unit: InventoryUnit,
    public minThreshold: number,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public fifoEnabled: boolean = true,
    public batchCode?: string,
    public expiresAt?: Date,
  ) {
    if (quantity < 0) {
      throw new Error('Quantity cannot be negative');
    }
    if (minThreshold < 0) {
      throw new Error('Minimum threshold cannot be negative');
    }
  }

  increase(amount: number): void {
    if (amount <= 0) {
      throw new Error('Increase amount must be positive');
    }
    this.quantity += amount;
    this.touch();
  }

  decrease(amount: number): void {
    if (amount <= 0) {
      throw new Error('Decrease amount must be positive');
    }
    if (this.quantity - amount < 0) {
      throw new Error('Insufficient stock');
    }
    this.quantity -= amount;
    this.touch();
  }

  needsRestock(): boolean {
    return this.quantity <= this.minThreshold;
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
