import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryItemEntity } from '../../infrastructure/persistence/typeorm/entities/inventory-item.entity';
import { InventoryService } from '../../application/inventory/inventory.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { InventoryTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/inventory-typeorm.repository';
import { InventoryController } from '../../interfaces/http/controllers/inventory.controller';

const inventoryRepositoryProvider = {
  provide: REPOSITORY_TOKENS.INVENTORY,
  useClass: InventoryTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([InventoryItemEntity])],
  controllers: [InventoryController],
  providers: [InventoryService, inventoryRepositoryProvider],
  exports: [InventoryService, inventoryRepositoryProvider],
})
export class InventoryModule {}
