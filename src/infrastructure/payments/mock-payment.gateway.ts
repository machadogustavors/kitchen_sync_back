import { Injectable } from '@nestjs/common';
import { PaymentGateway, PaymentGatewayChargePayload } from '../../application/payments/payment-gateway';
import { Money } from '../../domain/value-objects/money.vo';

@Injectable()
export class MockPaymentGateway implements PaymentGateway {
  async authorizeCharge(payload: PaymentGatewayChargePayload): Promise<{ reference: string }> {
    return { reference: `mock-${payload.orderId}-${Date.now()}` };
  }

  async captureCharge(reference: string): Promise<void> {
    return;
  }

  async refundCharge(reference: string, amount: Money): Promise<void> {
    return;
  }
}
