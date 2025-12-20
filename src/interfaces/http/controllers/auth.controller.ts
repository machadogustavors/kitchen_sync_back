import { Body, Controller, Get, Param, Post, NotFoundException } from '@nestjs/common';
import { AuthService } from '../../../application/auth/auth.service';
import { AuthResponse, ChangePasswordDto, LoginDto, RegisterUserDto, UserResponse, ValidateCredentialsDto, NextAuthUserResponse } from '../dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterUserDto): Promise<UserResponse> {
    const user = await this.authService.register({
      restaurantId: dto.restaurantId ?? null,
      email: dto.email,
      password: dto.password,
      roles: dto.roles,
    });
    return UserResponse.fromDomain(user);
  }

  @Post('login')
  async login(@Body() dto: LoginDto): Promise<AuthResponse> {
    return this.authService.login({ email: dto.email, password: dto.password });
  }

  @Post('credentials')
  async validateCredentials(@Body() dto: ValidateCredentialsDto): Promise<NextAuthUserResponse | null> {
    const user = await this.authService.validateCredentials(dto.email, dto.password);
    
    if (!user) {
      return null;
    }

    return NextAuthUserResponse.fromDomain(user);
  }

  @Get('user/:id')
  async getUserById(@Param('id') id: string): Promise<NextAuthUserResponse> {
    const user = await this.authService.getUserById(id);
    
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return NextAuthUserResponse.fromDomain(user);
  }

  @Get('user/email/:email')
  async getUserByEmail(@Param('email') email: string): Promise<NextAuthUserResponse> {
    const user = await this.authService.getUserByEmail(email);
    
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return NextAuthUserResponse.fromDomain(user);
  }

  @Post('change-password')
  async changePassword(@Body() dto: ChangePasswordDto): Promise<void> {
    await this.authService.changePassword(dto.userId, dto.newPassword);
  }
}
