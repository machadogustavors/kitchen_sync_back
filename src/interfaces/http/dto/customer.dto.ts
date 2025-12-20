import { PartialType } from '@nestjs/mapped-types';
import { IsDateString, IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Min } from 'class-validator';
import { Customer } from '../../../domain/entities/customer';

export class CreateCustomerDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  phone!: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;
}

export class UpdateCustomerDto extends PartialType(CreateCustomerDto) {
  @IsOptional()
  @Min(0)
  loyaltyPoints?: number;
}

export class CustomerResponse {
  id!: string;
  restaurantId!: string;
  name!: string;
  email!: string;
  phone!: string;
  birthDate?: Date;
  loyaltyPoints!: number;
  createdAt!: Date;
  updatedAt!: Date;

  static fromDomain(customer: Customer): CustomerResponse {
    const response = new CustomerResponse();
    response.id = customer.id;
    response.restaurantId = customer.restaurantId;
    response.name = customer.name;
    response.email = customer.email;
    response.phone = customer.phone;
    response.birthDate = customer.birthDate;
    response.loyaltyPoints = customer.loyaltyPoints;
    response.createdAt = customer.createdAt;
    response.updatedAt = customer.updatedAt;
    return response;
  }
}
