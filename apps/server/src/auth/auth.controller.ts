import { Body, Controller, Get, Param, Post, Req, Res, UseGuards } from '@nestjs/common';
// Services
import { AuthService } from './auth.service';

// Types & DTOs
import type { IUser, SignInResponseDTO, UserRoleType } from '@repo/shared-types';
import type { ISignInDto, ISignUpDto, IResetPasswordDto, IUpdatePasswordDto, IUpdateUserDto } from '@repo/shared-types';

// Guards
import { AuthGuard } from './guards/auth.guard';

// Decorators
import { User } from './decorators/user.decorator';
import { UserRole } from './decorators/role.decorator';

import type { FastifyReply } from 'fastify'

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('sign-in')
    async signIn(@Body() body: ISignInDto, @Res({ passthrough: true }) res: FastifyReply): Promise<SignInResponseDTO> {
        const user = await this.authService.signIn(body.email, body.password);

        const accessToken = user.session.access_token;
        res.setCookie('__Secure-token', accessToken, {
            path: "/",
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 // 1 day
        })

        return {
            user_id: user.user.id,
            email: user.user.email ?? "",
            role: user.user?.role?.replace("single_room.", "") as UserRoleType ?? "user"
        };
    }

    @Get('users')
    async getUsers() {
        return this.authService.getUsers();
    }

    @Get('profile')
    @UseGuards(AuthGuard)
    async getProfile(@User() user: IUser) {
        return {
            id: user.id,
            email: user.email,
            name: user.user_metadata?.name,
            role: user.user_metadata?.role,
        };
    }

    @UserRole("manager")
    @UseGuards(AuthGuard)
    @Post('create-user')
    async signUp(@Body() body: ISignUpDto) {
        return this.authService.signUp(body.email, body.name, body.role);
    }

    @Post('reset-password')
    async resetPassword(@Body() body: IResetPasswordDto) {
        return this.authService.resetPassword(body.email);
    }

    @Post('update-password')
    async updatePassword(@Body() body: IUpdatePasswordDto) {
        return this.authService.updatePasswordWithOtp(body.email, body.password, body.token);
    }

    @Post('update-user/:id')
    async updateUser(@Param('id') id: string, @Body() body: IUpdateUserDto) {
        return this.authService.updateUser(id, body.role);
    }

    @Post('verify-session')
    @UseGuards(AuthGuard)
    async verifySession(@Req() req: any): Promise<IUser> {
        return req.user as IUser;
    }
}
