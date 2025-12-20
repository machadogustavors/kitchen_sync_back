import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString, Length } from 'class-validator';
import { Restaurant, RestaurantStatus } from '../../../domain/entities/restaurant';

export class CreateRestaurantDto {
  @IsString()
  @Length(2, 150)
  name!: string;

  @IsString()
  @Length(10, 255)
  description!: string;

  @IsString()
  @Length(5, 255)
  address!: string;

  @IsString()
  phone!: string;
}

export class UpdateRestaurantDto extends PartialType(CreateRestaurantDto) {
  @IsOptional()
  status?: RestaurantStatus;
}

export class RestaurantResponse {
  id!: string;

  name!: string;

  description!: string;

  address!: string;

  phone!: string;

  status!: RestaurantStatus;

  createdAt!: Date;

  updatedAt!: Date;

  static fromDomain(restaurant: Restaurant): RestaurantResponse {
    const response = new RestaurantResponse();
    response.id = restaurant.id;
    response.name = restaurant.name;
    response.description = restaurant.description;
    response.address = restaurant.address;
    response.phone = restaurant.phone;
    response.status = restaurant.status;
    response.createdAt = restaurant.createdAt;
    response.updatedAt = restaurant.updatedAt;
    return response;
  }
}
