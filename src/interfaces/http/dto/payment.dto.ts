import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { Payment, PaymentMethod, PaymentStatus } from '../../../domain/entities/payment';

export class AuthorizePaymentDto {
  @IsString()
  @IsNotEmpty()
  orderId!: string;

  @IsEnum(PaymentMethod)
  method!: PaymentMethod;

  @IsNumber()
  @IsPositive()
  amount!: number;

  @IsOptional()
  @IsString()
  tokenizedCard?: string;

  @IsOptional()
  @IsString()
  customerId?: string;
}

export class CapturePaymentDto {
  @IsString()
  @IsNotEmpty()
  paymentId!: string;
}

export class RefundPaymentDto extends CapturePaymentDto {
  @IsNumber()
  @IsPositive()
  amount!: number;
}

export class PaymentResponse {
  id!: string;
  orderId!: string;
  restaurantId!: string;
  method!: PaymentMethod;
  status!: PaymentStatus;
  amount!: number;
  providerReference?: string;
  createdAt!: Date;
  updatedAt!: Date;

  static fromDomain(payment: Payment): PaymentResponse {
    const response = new PaymentResponse();
    response.id = payment.id;
    response.orderId = payment.orderId;
    response.restaurantId = payment.restaurantId;
    response.method = payment.method;
    response.status = payment.status;
    response.amount = payment.amount.toNumber();
    response.providerReference = payment.providerReference;
    response.createdAt = payment.createdAt;
    response.updatedAt = payment.updatedAt;
    return response;
  }
}
