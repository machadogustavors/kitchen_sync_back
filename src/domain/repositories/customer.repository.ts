import { Customer } from '../entities/customer';

export interface CustomerRepository {
  save(customer: Customer): Promise<Customer>;
  findById(id: string): Promise<Customer | null>;
  findByRestaurant(restaurantId: string): Promise<Customer[]>;
  findByEmail(email: string, restaurantId: string): Promise<Customer | null>;
}
