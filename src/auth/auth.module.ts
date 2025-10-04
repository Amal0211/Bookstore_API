import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LocalStrategy } from './local.strategy';
import { JwtStrategy } from './jwt.strategy';
@Module({
  imports:[UsersModule,PassportModule, JwtModule.registerAsync(
    {
      imports:[ConfigModule],
      inject: [ConfigService],
      useFactory:(cfg: ConfigService) =>({
        secret: cfg.get<string>('JWT_SECRET') ?? 'THISISASECRETKEY',
        signOptions:{ expiresIn: '1h'},
      })
    }
  )],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
  exports:[AuthService],
})
export class AuthModule {}
