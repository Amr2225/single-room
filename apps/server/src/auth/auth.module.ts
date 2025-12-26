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


@Module({
  imports: [UserModule, PassportModule, JwtModule],
  providers: [AuthService, AuthGuard, LocalAuthGuard, LocalStrategy],
  controllers: [AuthController],
  exports: [AuthGuard],
})
export class AuthModule { }
