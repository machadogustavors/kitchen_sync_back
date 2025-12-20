import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole, User } from '../../../domain/entities/user';

export class RegisterUserDto {
  @IsOptional()
  @IsString()
  restaurantId?: string | null;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsArray()
  roles!: UserRole[];
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}

export class ChangePasswordDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsString()
  @MinLength(8)
  newPassword!: string;
}

export class AuthResponse {
  accessToken!: string;
  expiresIn!: number;
}

export class UserResponse {
  id!: string;
  restaurantId!: string | null;
  email!: string;
  roles!: UserRole[];
  status!: string;
  createdAt!: Date;
  updatedAt!: Date;
  lastLoginAt?: Date;

  static fromDomain(user: User): UserResponse {
    const response = new UserResponse();
    response.id = user.id;
    response.restaurantId = user.restaurantId;
    response.email = user.email;
    response.roles = user.roles;
    response.status = user.status;
    response.createdAt = user.createdAt;
    response.updatedAt = user.updatedAt;
    response.lastLoginAt = user.lastLoginAt;
    return response;
  }
}

export class ValidateCredentialsDto {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}

export class NextAuthUserResponse {
  id!: string;
  email!: string;
  restaurantId!: string | null;
  roles!: UserRole[];

  static fromDomain(user: User): NextAuthUserResponse {
    const response = new NextAuthUserResponse();
    response.id = user.id;
    response.email = user.email;
    response.restaurantId = user.restaurantId;
    response.roles = user.roles;
    return response;
  }
}
