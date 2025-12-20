import { Money } from '../value-objects/money.vo';

export enum MenuItemStatus {
  AVAILABLE = 'AVAILABLE',
  UNAVAILABLE = 'UNAVAILABLE',
}

export class MenuItem {
  constructor(
    public readonly id: string,
    public readonly restaurantId: string,
    public name: string,
    public description: string,
    public price: Money,
    public category: string,
    public status: MenuItemStatus,
    public prepTimeMinutes: number,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public imageUrl?: string,
    public highlightedUntil?: Date,
  ) {}

  setAvailability(status: MenuItemStatus): void {
    this.status = status;
    this.touch();
  }

  updateDetails(details: Partial<Omit<MenuItem, 'id' | 'restaurantId' | 'createdAt' | 'updatedAt'>>): void {
    if (details.name) this.name = details.name;
    if (details.description) this.description = details.description;
    if (details.price) this.price = details.price;
    if (details.category) this.category = details.category;
    if (details.status) this.status = details.status;
    if (typeof details.prepTimeMinutes === 'number') this.prepTimeMinutes = details.prepTimeMinutes;
    if (details.imageUrl !== undefined) this.imageUrl = details.imageUrl;
    if (details.highlightedUntil !== undefined) this.highlightedUntil = details.highlightedUntil;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
