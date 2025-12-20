export enum RestaurantStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export class Restaurant {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public address: string,
    public phone: string,
    public status: RestaurantStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {}

  activate(): void {
    this.status = RestaurantStatus.ACTIVE;
    this.touch();
  }

  deactivate(): void {
    this.status = RestaurantStatus.INACTIVE;
    this.touch();
  }

  updateDetails(details: Partial<Pick<Restaurant, 'name' | 'description' | 'address' | 'phone'>>): void {
    if (details.name) this.name = details.name;
    if (details.description) this.description = details.description;
    if (details.address) this.address = details.address;
    if (details.phone) this.phone = details.phone;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
