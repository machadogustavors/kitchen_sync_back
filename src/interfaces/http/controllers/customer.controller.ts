import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CustomerService } from '../../../application/customers/customer.service';
import { CreateCustomerDto, CustomerResponse, UpdateCustomerDto } from '../dto/customer.dto';

@Controller('restaurants/:restaurantId/customers')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post()
  async create(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: CreateCustomerDto,
  ): Promise<CustomerResponse> {
    const customer = await this.customerService.create({
      restaurantId,
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
    });
    return CustomerResponse.fromDomain(customer);
  }

  @Get()
  async list(@Param('restaurantId') restaurantId: string): Promise<CustomerResponse[]> {
    const customers = await this.customerService.listByRestaurant(restaurantId);
    return customers.map(CustomerResponse.fromDomain);
  }

  @Patch(':id')
  async update(
    @Param('restaurantId') restaurantId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCustomerDto,
  ): Promise<CustomerResponse> {
    const customer = await this.customerService.update({
      id,
      restaurantId,
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      birthDate: dto.birthDate ? new Date(dto.birthDate) : null,
      loyaltyPoints: dto.loyaltyPoints,
    });
    return CustomerResponse.fromDomain(customer);
  }
}
