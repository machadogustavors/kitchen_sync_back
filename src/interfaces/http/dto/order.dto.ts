import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Order, OrderStatus, OrderType } from '../../../domain/entities/order';
import { OrderItem } from '../../../domain/entities/order-item';

export class CreateOrderItemDto {
  @IsString()
  @IsNotEmpty()
  menuItemId!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class CreateOrderDto {
  @IsOptional()
  @IsString()
  customerId?: string | null;

  @IsEnum(OrderType)
  orderType!: OrderType;

  @IsArray()
  @ArrayMinSize(1)
  @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];

  @IsOptional()
  @IsString()
  deliveryAddress?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsDateString()
  scheduledFor?: string;

  @IsOptional()
  @IsNumber()
  serviceFee?: number;

  @IsOptional()
  @IsNumber()
  deliveryFee?: number;

  @IsOptional()
  @IsNumber()
  discount?: number;
}

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status!: OrderStatus;
}

export class OrderItemResponse {
  menuItemId!: string;
  name!: string;
  quantity!: number;
  unitPrice!: number;
  notes?: string;

  static fromDomain(item: OrderItem): OrderItemResponse {
    const response = new OrderItemResponse();
    response.menuItemId = item.menuItemId;
    response.name = item.name;
    response.quantity = item.quantity;
    response.unitPrice = item.unitPrice.toNumber();
    response.notes = item.notes;
    return response;
  }
}

export class OrderResponse {
  id!: string;
  restaurantId!: string;
  customerId!: string | null;
  orderType!: OrderType;
  status!: OrderStatus;
  deliveryAddress?: string;
  notes?: string;
  scheduledFor?: Date;
  discount!: number;
  serviceFee!: number;
  deliveryFee!: number;
  subtotal!: number;
  total!: number;
  createdAt!: Date;
  updatedAt!: Date;
  items!: OrderItemResponse[];

  static fromDomain(order: Order): OrderResponse {
    const response = new OrderResponse();
    response.id = order.id;
    response.restaurantId = order.restaurantId;
    response.customerId = order.customerId;
    response.orderType = order.orderType;
    response.status = order.status;
    response.deliveryAddress = order.deliveryAddress;
    response.notes = order.notes;
    response.scheduledFor = order.scheduledFor;
    response.discount = order.getDiscount().toNumber();
    response.serviceFee = order.getServiceFee().toNumber();
    response.deliveryFee = order.getDeliveryFee().toNumber();
    response.subtotal = order.subtotal.toNumber();
    response.total = order.total.toNumber();
    response.createdAt = order.createdAt;
    response.updatedAt = order.updatedAt;
    response.items = order.items.map(OrderItemResponse.fromDomain);
    return response;
  }
}
