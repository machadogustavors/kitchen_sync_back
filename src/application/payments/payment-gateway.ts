import { Money } from '../../domain/value-objects/money.vo';
import { PaymentMethod } from '../../domain/entities/payment';

export interface PaymentGatewayChargePayload {
  orderId: string;
  restaurantId: string;
  method: PaymentMethod;
  amount: Money;
  tokenizedCard?: string;
  customerId?: string;
}

export interface PaymentGateway {
  authorizeCharge(payload: PaymentGatewayChargePayload): Promise<{ reference: string }>;
  captureCharge(reference: string): Promise<void>;
  refundCharge(reference: string, amount: Money): Promise<void>;
}
