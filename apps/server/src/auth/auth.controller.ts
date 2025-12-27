import { Controller, Post, Res, UseGuards } from '@nestjs/common';
// Services
import { AuthService } from './auth.service';
// import type { ISignInDto } from '@repo/shared-types';
import { LocalAuthGuard } from './guards/local-auth.guard';

// Types & DTOs
// import type { IUser, SignInResponseDTO, UserRoleType } from '@repo/shared-types';
// import type { ISignInDto, ISignUpDto, IResetPasswordDto, IUpdatePasswordDto, IUpdateUserDto } from '@repo/shared-types';
import { User as UserEntity } from "@/user/entity/user.entity"

// Guards
// import { AuthGuard } from './guards/auth.guard';

// Decorators
import { User } from './decorators/user.decorator';
// import { UserRole } from './decorators/role.decorator';

import type { FastifyReply } from 'fastify'
import { JwtRefreshAuthGuard } from './guards/jwt-refresh-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('sign-in')
    @UseGuards(LocalAuthGuard)
    async signIn(@User() user: UserEntity, @Res({ passthrough: true }) res: FastifyReply) {
        return await this.authService.signIn(user, res);
    }

    @Post("refresh")
    @UseGuards(JwtRefreshAuthGuard)
    async refreshToken(@User() user: UserEntity, @Res({ passthrough: true }) res: FastifyReply) {
        return await this.authService.signIn(user, res);
    }

    // @Post("google/login")
    // async googleLogin(@Res({ passthrough: true }) res: FastifyReply) {
    //     return await this.authService.googleLogin(res);
    // }
}
