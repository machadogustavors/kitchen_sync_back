import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { PaymentRepository } from '../../domain/repositories/payment.repository';
import { REPOSITORY_TOKENS, SERVICES_TOKENS } from '../../common/constants';
import { Money } from '../../domain/value-objects/money.vo';
import { Payment, PaymentMethod, PaymentStatus } from '../../domain/entities/payment';
import type { PaymentGateway } from './payment-gateway';

export interface AuthorizePaymentCommand {
  orderId: string;
  restaurantId: string;
  method: PaymentMethod;
  amount: number;
  tokenizedCard?: string;
  customerId?: string;
}

export interface CapturePaymentCommand {
  paymentId: string;
}

export interface RefundPaymentCommand {
  paymentId: string;
  amount: number;
}

@Injectable()
export class PaymentService {
  constructor(
    @Inject(REPOSITORY_TOKENS.PAYMENT)
    private readonly paymentRepository: PaymentRepository,
    @Inject(SERVICES_TOKENS.PAYMENT_GATEWAY)
    private readonly paymentGateway: PaymentGateway,
  ) {}

  async authorize(command: AuthorizePaymentCommand): Promise<Payment> {
    const payment = new Payment(
      randomUUID(),
      command.orderId,
      command.restaurantId,
      command.method,
      PaymentStatus.PENDING,
      Money.from(command.amount),
    );

    await this.paymentRepository.save(payment);

    const result = await this.paymentGateway.authorizeCharge({
      orderId: command.orderId,
      restaurantId: command.restaurantId,
      method: command.method,
      amount: payment.amount,
      tokenizedCard: command.tokenizedCard,
      customerId: command.customerId,
    });

    payment.markAuthorized(result.reference);

    return this.paymentRepository.save(payment);
  }

  async capture(command: CapturePaymentCommand): Promise<Payment> {
    const payment = await this.paymentRepository.findById(command.paymentId);

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status !== PaymentStatus.AUTHORIZED) {
      throw new BadRequestException('Payment is not authorized');
    }

    if (!payment.providerReference) {
      throw new BadRequestException('Payment does not have a provider reference');
    }

    await this.paymentGateway.captureCharge(payment.providerReference);

    payment.markSettled();

    return this.paymentRepository.save(payment);
  }

  async refund(command: RefundPaymentCommand): Promise<Payment> {
    const payment = await this.paymentRepository.findById(command.paymentId);

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (!payment.providerReference) {
      throw new BadRequestException('Payment does not have a provider reference');
    }

    await this.paymentGateway.refundCharge(payment.providerReference, Money.from(command.amount));

    payment.markRefunded();

    return this.paymentRepository.save(payment);
  }

  async findByOrder(orderId: string): Promise<Payment[]> {
    return this.paymentRepository.findByOrderId(orderId);
  }

  async findById(paymentId: string): Promise<Payment | null> {
    return this.paymentRepository.findById(paymentId);
  }
}
