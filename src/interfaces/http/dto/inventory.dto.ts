import { IsBoolean, IsEnum, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { InventoryItem, InventoryUnit } from '../../../domain/entities/inventory-item';

export class RegisterInventoryItemDto {
  @IsString()
  @MaxLength(150)
  name!: string;

  @IsNumber()
  @Min(0)
  quantity!: number;

  @IsEnum(InventoryUnit)
  unit!: InventoryUnit;

  @IsNumber()
  @Min(0)
  minThreshold!: number;

  @IsOptional()
  @IsBoolean()
  fifoEnabled?: boolean;

  @IsOptional()
  @IsString()
  batchCode?: string;

  @IsOptional()
  @IsString()
  expiresAt?: string;
}

export class AdjustInventoryDto {
  @IsNumber()
  amount!: number;
}

export class InventoryItemResponse {
  id!: string;
  restaurantId!: string;
  name!: string;
  quantity!: number;
  unit!: InventoryUnit;
  minThreshold!: number;
  fifoEnabled!: boolean;
  batchCode?: string;
  expiresAt?: Date;
  createdAt!: Date;
  updatedAt!: Date;

  static fromDomain(item: InventoryItem): InventoryItemResponse {
    const response = new InventoryItemResponse();
    response.id = item.id;
    response.restaurantId = item.restaurantId;
    response.name = item.name;
    response.quantity = item.quantity;
    response.unit = item.unit;
    response.minThreshold = item.minThreshold;
    response.fifoEnabled = item.fifoEnabled;
    response.batchCode = item.batchCode;
    response.expiresAt = item.expiresAt;
    response.createdAt = item.createdAt;
    response.updatedAt = item.updatedAt;
    return response;
  }
}
