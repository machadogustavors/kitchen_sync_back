export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  RESTAURANT_ADMIN = 'RESTAURANT_ADMIN',
  KITCHEN_STAFF = 'KITCHEN_STAFF',
  ANALYST = 'ANALYST',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export class User {
  constructor(
    public readonly id: string,
    public readonly restaurantId: string | null,
    public email: string,
    public passwordHash: string,
    public roles: UserRole[],
    public status: UserStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public lastLoginAt?: Date,
  ) {}

  activate(): void {
    this.status = UserStatus.ACTIVE;
    this.touch();
  }

  deactivate(): void {
    this.status = UserStatus.INACTIVE;
    this.touch();
  }

  updateProfile(email: string, roles: UserRole[]): void {
    this.email = email;
    this.roles = roles;
    this.touch();
  }

  updatePassword(hash: string): void {
    this.passwordHash = hash;
    this.touch();
  }

  markLogin(): void {
    this.lastLoginAt = new Date();
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
