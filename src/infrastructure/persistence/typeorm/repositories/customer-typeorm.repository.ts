import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { CustomerRepository } from '../../../../domain/repositories/customer.repository';
import { Customer } from '../../../../domain/entities/customer';
import { CustomerEntity } from '../entities/customer.entity';

@Injectable()
export class CustomerTypeOrmRepository implements CustomerRepository {
  constructor(
    @InjectRepository(CustomerEntity)
    private readonly repository: Repository<CustomerEntity>,
  ) {}

  async save(customer: Customer): Promise<Customer> {
    const partialEntity: Partial<CustomerEntity> = {
      id: customer.id,
      restaurantId: customer.restaurantId,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      birthDate: customer.birthDate ?? null,
      loyaltyPoints: customer.loyaltyPoints,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
    };

    const saved = await this.repository.save(this.repository.create(partialEntity));
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Customer | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRestaurant(restaurantId: string): Promise<Customer[]> {
    const entities = await this.repository.find({ where: { restaurantId }, order: { name: 'ASC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByEmail(email: string, restaurantId: string): Promise<Customer | null> {
    const entity = await this.repository.findOne({ where: { email, restaurantId } });
    return entity ? this.toDomain(entity) : null;
  }

  private toDomain(entity: CustomerEntity): Customer {
    return new Customer(
      entity.id,
      entity.restaurantId,
      entity.name,
      entity.email,
      entity.phone,
      entity.createdAt,
      entity.updatedAt,
      entity.birthDate ?? undefined,
      entity.loyaltyPoints,
    );
  }
}
