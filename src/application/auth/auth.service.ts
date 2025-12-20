import { ConflictException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { hash, compare } from 'bcrypt';
import { randomUUID } from 'crypto';
import type { UserRepository } from '../../domain/repositories/user.repository';
import { User, UserRole, UserStatus } from '../../domain/entities/user';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface RegisterUserCommand {
  restaurantId: string | null;
  email: string;
  password: string;
  roles: UserRole[];
}

export interface LoginCommand {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  expiresIn: number;
}

@Injectable()
export class AuthService {
  private readonly saltRounds: number;

  constructor(
    @Inject(REPOSITORY_TOKENS.USER)
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    this.saltRounds = this.configService.get<number>('AUTH_SALT_ROUNDS', 10);
  }

  async register(command: RegisterUserCommand): Promise<User> {
    const existing = await this.userRepository.findByEmail(command.email.toLowerCase());
    if (existing) {
      throw new ConflictException('User already exists');
    }

    const now = new Date();
    const passwordHash = await hash(command.password, this.saltRounds);

    const user = new User(
      randomUUID(),
      command.restaurantId,
      command.email.toLowerCase(),
      passwordHash,
      command.roles,
      UserStatus.ACTIVE,
      now,
      now,
    );

    return this.userRepository.save(user);
  }

  async login(command: LoginCommand): Promise<AuthTokens> {
    const user = await this.userRepository.findByEmail(command.email.toLowerCase());

    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await compare(command.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    user.markLogin();
    await this.userRepository.save(user);

    const expiresIn = this.configService.get<number>('AUTH_TOKEN_EXPIRES_IN', 3600);
    const payload = { sub: user.id, roles: user.roles, restaurantId: user.restaurantId };
    const accessToken = await this.jwtService.signAsync(payload, { expiresIn });

    return { accessToken, expiresIn };
  }

  async changePassword(userId: string, newPassword: string): Promise<void> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const passwordHash = await hash(newPassword, this.saltRounds);
    user.updatePassword(passwordHash);
    await this.userRepository.save(user);
  }

  async validateCredentials(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findByEmail(email.toLowerCase());

    if (!user || user.status !== UserStatus.ACTIVE) {
      return null;
    }

    const passwordMatches = await compare(password, user.passwordHash);
    if (!passwordMatches) {
      return null;
    }

    user.markLogin();
    await this.userRepository.save(user);

    return user;
  }

  async getUserById(userId: string): Promise<User | null> {
    return this.userRepository.findById(userId);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email.toLowerCase());
  }
}
