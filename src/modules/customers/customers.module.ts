import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerEntity } from '../../infrastructure/persistence/typeorm/entities/customer.entity';
import { CustomerService } from '../../application/customers/customer.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { CustomerTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/customer-typeorm.repository';
import { CustomerController } from '../../interfaces/http/controllers/customer.controller';

const customerRepositoryProvider = {
  provide: REPOSITORY_TOKENS.CUSTOMER,
  useClass: CustomerTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([CustomerEntity])],
  controllers: [CustomerController],
  providers: [CustomerService, customerRepositoryProvider],
  exports: [CustomerService, customerRepositoryProvider],
})
export class CustomersModule {}
