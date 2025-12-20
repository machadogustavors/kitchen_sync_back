import { Money } from '../value-objects/money.vo';

export enum PaymentStatus {
  PENDING = 'PENDING',
  AUTHORIZED = 'AUTHORIZED',
  SETTLED = 'SETTLED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  PIX = 'PIX',
  CASH = 'CASH',
  MEAL_VOUCHER = 'MEAL_VOUCHER',
}

export class Payment {
  constructor(
    public readonly id: string,
    public readonly orderId: string,
    public readonly restaurantId: string,
    public readonly method: PaymentMethod,
    public status: PaymentStatus,
    public readonly amount: Money,
  public providerReference?: string,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
  ) {}

  markAuthorized(reference: string): void {
    this.status = PaymentStatus.AUTHORIZED;
    this.providerReference = reference;
    this.touch();
  }

  markSettled(): void {
    this.status = PaymentStatus.SETTLED;
    this.touch();
  }

  markFailed(): void {
    this.status = PaymentStatus.FAILED;
    this.touch();
  }

  markRefunded(): void {
    this.status = PaymentStatus.REFUNDED;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}
