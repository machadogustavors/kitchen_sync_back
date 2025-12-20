import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentEntity } from '../../infrastructure/persistence/typeorm/entities/payment.entity';
import { PaymentService } from '../../application/payments/payment.service';
import { REPOSITORY_TOKENS, SERVICES_TOKENS } from '../../common/constants';
import { PaymentTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/payment-typeorm.repository';
import { PaymentController } from '../../interfaces/http/controllers/payment.controller';
import { MockPaymentGateway } from '../../infrastructure/payments/mock-payment.gateway';

const paymentRepositoryProvider = {
  provide: REPOSITORY_TOKENS.PAYMENT,
  useClass: PaymentTypeOrmRepository,
};

const paymentGatewayProvider = {
  provide: SERVICES_TOKENS.PAYMENT_GATEWAY,
  useClass: MockPaymentGateway,
};

@Module({
  imports: [TypeOrmModule.forFeature([PaymentEntity])],
  controllers: [PaymentController],
  providers: [PaymentService, paymentRepositoryProvider, paymentGatewayProvider],
  exports: [PaymentService, paymentRepositoryProvider, paymentGatewayProvider],
})
export class PaymentsModule {}
