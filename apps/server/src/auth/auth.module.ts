import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthGuard } from './guards/auth.guard';
import { UserModule } from '@/user/user.module';

// Auth Modules
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { LocalStrategy } from './strategies/local.stratgey';
import { JwtStrategy } from './strategies/jwt.stratgey';
import { JwtRefreshStrategy } from './strategies/jwt-refresh.stratgey';
import { JwtRefreshAuthGuard } from './guards/jwt-refresh-auth.guard';
import googleOauthConfig from './config/google-oauth.config';
import { ConfigModule } from '@nestjs/config';
import { GoogleStrategy } from './strategies/google.stratgey';
import { GoogleAuthGuard } from './guards/google-auth.guard';


@Module({
  imports: [UserModule, PassportModule, JwtModule, ConfigModule.forFeature(googleOauthConfig)],
  providers: [AuthService, AuthGuard, LocalAuthGuard, LocalStrategy, JwtStrategy, JwtRefreshStrategy, JwtRefreshAuthGuard, GoogleStrategy, GoogleAuthGuard],
  controllers: [AuthController],
  exports: [AuthGuard],
})
export class AuthModule { }
