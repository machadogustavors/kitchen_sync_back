import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserEntity } from '../../infrastructure/persistence/typeorm/entities/user.entity';
import { AuthService } from '../../application/auth/auth.service';
import { REPOSITORY_TOKENS } from '../../common/constants';
import { UserTypeOrmRepository } from '../../infrastructure/persistence/typeorm/repositories/user-typeorm.repository';
import { AuthController } from '../../interfaces/http/controllers/auth.controller';

const userRepositoryProvider = {
  provide: REPOSITORY_TOKENS.USER,
  useClass: UserTypeOrmRepository,
};

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('auth.jwtSecret'),
        signOptions: {
          expiresIn: configService.get<number>('auth.expiresIn'),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, userRepositoryProvider],
  exports: [AuthService, userRepositoryProvider],
})
export class AuthModule {}
