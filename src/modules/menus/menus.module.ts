import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuItemEntity } from '../../infrastructure/persistence/typeorm/entities/menu-item.entity';
import { MenuService } from '../../application/menus/menu.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { MenuItemTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/menu-item-typeorm.repository';
import { MenuController } from '../../interfaces/http/controllers/menu.controller';

const menuItemRepositoryProvider = {
  provide: REPOSITORY_TOKENS.MENU_ITEM,
  useClass: MenuItemTypeOrmRepository,
};

@Module({
  imports: [TypeOrmModule.forFeature([MenuItemEntity])],
  controllers: [MenuController],
  providers: [MenuService, menuItemRepositoryProvider],
  exports: [MenuService, menuItemRepositoryProvider],
})
export class MenusModule {}
