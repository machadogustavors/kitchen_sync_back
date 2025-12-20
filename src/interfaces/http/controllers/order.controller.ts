import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { OrderService } from '../../../application/orders/order.service';
import { CreateOrderDto, OrderResponse, UpdateOrderStatusDto } from '../dto/order.dto';

@Controller('restaurants/:restaurantId/orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async create(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: CreateOrderDto,
  ): Promise<OrderResponse> {
    const order = await this.orderService.create({
      restaurantId,
      customerId: dto.customerId ?? null,
      orderType: dto.orderType,
      items: dto.items,
      deliveryAddress: dto.deliveryAddress,
      notes: dto.notes,
      scheduledFor: dto.scheduledFor ? new Date(dto.scheduledFor) : undefined,
      serviceFee: dto.serviceFee,
      deliveryFee: dto.deliveryFee,
      discount: dto.discount,
    });

    return OrderResponse.fromDomain(order);
  }

  @Get()
  async list(@Param('restaurantId') restaurantId: string): Promise<OrderResponse[]> {
    const orders = await this.orderService.listByRestaurant(restaurantId);
    return orders.map(OrderResponse.fromDomain);
  }

  @Get('open')
  async listOpen(@Param('restaurantId') restaurantId: string): Promise<OrderResponse[]> {
    const orders = await this.orderService.listOpenOrders(restaurantId);
    return orders.map(OrderResponse.fromDomain);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<OrderResponse> {
    const order = await this.orderService.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return OrderResponse.fromDomain(order);
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto): Promise<OrderResponse> {
    const order = await this.orderService.updateStatus({ orderId: id, status: dto.status });
    return OrderResponse.fromDomain(order);
  }
}
