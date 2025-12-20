import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { InventoryService } from '../../../application/inventory/inventory.service';
import { AdjustInventoryDto, InventoryItemResponse, RegisterInventoryItemDto } from '../dto/inventory.dto';

@Controller('restaurants/:restaurantId/inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  async register(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: RegisterInventoryItemDto,
  ): Promise<InventoryItemResponse> {
    const item = await this.inventoryService.register({
      restaurantId,
      name: dto.name,
      quantity: dto.quantity,
      unit: dto.unit,
      minThreshold: dto.minThreshold,
      fifoEnabled: dto.fifoEnabled,
      batchCode: dto.batchCode,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
    });
    return InventoryItemResponse.fromDomain(item);
  }

  @Post(':id/increase')
  async increase(
    @Param('restaurantId') restaurantId: string,
    @Param('id') id: string,
    @Body() dto: AdjustInventoryDto,
  ): Promise<InventoryItemResponse> {
    const item = await this.inventoryService.increaseStock({ id, restaurantId, amount: dto.amount });
    return InventoryItemResponse.fromDomain(item);
  }

  @Post(':id/decrease')
  async decrease(
    @Param('restaurantId') restaurantId: string,
    @Param('id') id: string,
    @Body() dto: AdjustInventoryDto,
  ): Promise<InventoryItemResponse> {
    const item = await this.inventoryService.decreaseStock({ id, restaurantId, amount: dto.amount });
    return InventoryItemResponse.fromDomain(item);
  }

  @Get()
  async list(@Param('restaurantId') restaurantId: string): Promise<InventoryItemResponse[]> {
    const items = await this.inventoryService.listByRestaurant(restaurantId);
    return items.map(InventoryItemResponse.fromDomain);
  }
}
