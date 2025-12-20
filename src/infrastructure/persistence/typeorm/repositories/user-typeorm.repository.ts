import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { UserRepository } from '../../../../domain/repositories/user.repository';
import { User, UserRole, UserStatus } from '../../../../domain/entities/user';
import { UserEntity } from '../entities/user.entity';

@Injectable()
export class UserTypeOrmRepository implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async save(user: User): Promise<User> {
    const partial: Partial<UserEntity> = {
      id: user.id,
      restaurantId: user.restaurantId,
      email: user.email,
      passwordHash: user.passwordHash,
      roles: user.roles,
      status: user.status,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      lastLoginAt: user.lastLoginAt ?? null,
    };

    const saved = await this.repository.save(this.repository.create(partial));
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { email } });
    return entity ? this.toDomain(entity) : null;
  }

  private toDomain(entity: UserEntity): User {
    return new User(
      entity.id,
      entity.restaurantId ?? null,
      entity.email,
      entity.passwordHash,
      entity.roles as UserRole[],
      entity.status as UserStatus,
      entity.createdAt,
      entity.updatedAt,
      entity.lastLoginAt ?? undefined,
    );
  }
}
