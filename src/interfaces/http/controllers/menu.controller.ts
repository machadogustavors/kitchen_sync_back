import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { MenuService } from '../../../application/menus/menu.service';
import { CreateMenuItemDto, MenuItemResponse, UpdateMenuItemDto } from '../dto/menu-item.dto';

@Controller('restaurants/:restaurantId/menu-items')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Post()
  async create(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: CreateMenuItemDto,
  ): Promise<MenuItemResponse> {
    const item = await this.menuService.create({ ...dto, restaurantId });
    return MenuItemResponse.fromDomain(item);
  }

  @Get()
  async list(@Param('restaurantId') restaurantId: string): Promise<MenuItemResponse[]> {
    const items = await this.menuService.listByRestaurant(restaurantId);
    return items.map(MenuItemResponse.fromDomain);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateMenuItemDto): Promise<MenuItemResponse> {
    const item = await this.menuService.update({ id, ...dto });
    return MenuItemResponse.fromDomain(item);
  }

  @Delete(':id')
  async delete(@Param('restaurantId') restaurantId: string, @Param('id') id: string): Promise<void> {
    await this.menuService.delete(restaurantId, id);
  }
}
