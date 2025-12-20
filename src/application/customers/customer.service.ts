import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface CreateCustomerCommand {
  restaurantId: string;
  name: string;
  email: string;
  phone: string;
  birthDate?: Date;
}

export interface UpdateCustomerCommand {
  id: string;
  restaurantId: string;
  name?: string;
  email?: string;
  phone?: string;
  birthDate?: Date | null;
  loyaltyPoints?: number;
}

@Injectable()
export class CustomerService {
  constructor(
    @Inject(REPOSITORY_TOKENS.CUSTOMER)
    private readonly customerRepository: CustomerRepository,
  ) {}

  async create(command: CreateCustomerCommand): Promise<Customer> {
    const now = new Date();
    const customer = new Customer(
      randomUUID(),
      command.restaurantId,
      command.name,
      command.email,
      command.phone,
      now,
      now,
      command.birthDate,
    );

    return this.customerRepository.save(customer);
  }

  async update(command: UpdateCustomerCommand): Promise<Customer> {
    const customer = await this.customerRepository.findById(command.id);

    if (!customer || customer.restaurantId !== command.restaurantId) {
      throw new NotFoundException('Customer not found');
    }

    customer.updateProfile({
      name: command.name,
      email: command.email,
      phone: command.phone,
      birthDate: command.birthDate === null ? undefined : command.birthDate,
      loyaltyPoints: command.loyaltyPoints,
    });

    return this.customerRepository.save(customer);
  }

  async listByRestaurant(restaurantId: string): Promise<Customer[]> {
    return this.customerRepository.findByRestaurant(restaurantId);
  }

  async findByEmail(email: string, restaurantId: string): Promise<Customer | null> {
    return this.customerRepository.findByEmail(email, restaurantId);
  }
}
