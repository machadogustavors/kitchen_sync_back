import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MaxLength, Min } from 'class-validator';
import { MenuItem, MenuItemStatus } from '../../../domain/entities/menu-item';

export class CreateMenuItemDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  description!: string;

  @IsNumber()
  @IsPositive()
  price!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  category!: string;

  @IsOptional()
  @IsEnum(MenuItemStatus)
  status?: MenuItemStatus;

  @IsNumber()
  @Min(0)
  prepTimeMinutes!: number;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}

export class UpdateMenuItemDto extends PartialType(CreateMenuItemDto) {
  @IsOptional()
  highlightedUntil?: Date | null;
}

export class MenuItemResponse {
  id!: string;
  restaurantId!: string;
  name!: string;
  description!: string;
  price!: number;
  category!: string;
  status!: MenuItemStatus;
  prepTimeMinutes!: number;
  imageUrl?: string;
  highlightedUntil?: Date;
  createdAt!: Date;
  updatedAt!: Date;

  static fromDomain(item: MenuItem): MenuItemResponse {
    const response = new MenuItemResponse();
    response.id = item.id;
    response.restaurantId = item.restaurantId;
    response.name = item.name;
    response.description = item.description;
    response.price = item.price.toNumber();
    response.category = item.category;
    response.status = item.status;
    response.prepTimeMinutes = item.prepTimeMinutes;
    response.imageUrl = item.imageUrl;
    response.highlightedUntil = item.highlightedUntil;
    response.createdAt = item.createdAt;
    response.updatedAt = item.updatedAt;
    return response;
  }
}
