import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { PaymentRepository } from '../../../../domain/repositories/payment.repository';
import { PaymentEntity } from '../entities/payment.entity';
import { Payment, PaymentMethod, PaymentStatus } from '../../../../domain/entities/payment';
import { Money } from '../../../../domain/value-objects/money.vo';

@Injectable()
export class PaymentTypeOrmRepository implements PaymentRepository {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly repository: Repository<PaymentEntity>,
  ) {}

  async save(payment: Payment): Promise<Payment> {
    const entity = this.repository.create({
      id: payment.id,
      orderId: payment.orderId,
      restaurantId: payment.restaurantId,
      method: payment.method,
      status: payment.status,
      amountInCents: payment.amount.toCents(),
      providerReference: payment.providerReference,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
    });

    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Payment | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByOrderId(orderId: string): Promise<Payment[]> {
    const entities = await this.repository.find({ where: { orderId }, order: { createdAt: 'DESC' } });
    return entities.map((entity) => this.toDomain(entity));
  }

  private toDomain(entity: PaymentEntity): Payment {
    return new Payment(
      entity.id,
      entity.orderId,
      entity.restaurantId,
      entity.method as PaymentMethod,
      entity.status as PaymentStatus,
      Money.fromCents(entity.amountInCents),
      entity.providerReference ?? undefined,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}
