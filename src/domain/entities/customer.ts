export class Customer {
  constructor(
    public readonly id: string,
    public readonly restaurantId: string,
    public name: string,
    public email: string,
    public phone: string,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public birthDate?: Date,
    public loyaltyPoints: number = 0,
  ) {}

  updateProfile(profile: Partial<Omit<Customer, 'id' | 'restaurantId' | 'createdAt' | 'updatedAt'>>): void {
    if (profile.name) this.name = profile.name;
    if (profile.email) this.email = profile.email;
    if (profile.phone) this.phone = profile.phone;
    if (profile.birthDate !== undefined) this.birthDate = profile.birthDate;
    if (typeof profile.loyaltyPoints === 'number') this.loyaltyPoints = profile.loyaltyPoints;
    this.touch();
  }

  addLoyaltyPoints(points: number): void {
    if (points < 0) {
      throw new Error('Points must be non-negative');
    }

    this.loyaltyPoints += points;
    this.touch();
  }

  consumeLoyaltyPoints(points: number): void {
    if (points < 0) {
      throw new Error('Points must be non-negative');
    }

    if (points > this.loyaltyPoints) {
      throw new Error('Insufficient loyalty points');
    }

    this.loyaltyPoints -= points;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
