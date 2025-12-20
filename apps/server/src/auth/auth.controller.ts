import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import type { IUser } from '@repo/shared-types';
import { AuthService } from './auth.service';
import { AuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';
import { Roles } from './decorators/role.decorator';
import { SignInDto, SignUpDto, ResetPasswordDto, UpdatePasswordDto } from './dto';
import type { IIsignInDto } from './dto/sign-in.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('sign-in')
    async signIn(@Body() body: IIsignInDto) {
        return this.authService.signIn(body.email, body.password);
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

    @Roles(["admin"])
    @UseGuards(AuthGuard)
    @Post('create-user')
    async signUp(@Body() body: SignUpDto) {
        return this.authService.signUp(body.email, body.name, body.role);
    }

    @Post('reset-password')
    async resetPassword(@Body() body: ResetPasswordDto) {
        return this.authService.resetPassword(body.email);
    }

    @Post('update-password')
    async updatePassword(@Body() body: UpdatePasswordDto) {
        return this.authService.updatePasswordWithOtp(body.email, body.password, body.token);
    }

    @Post('update-user/:id')
    async updateUser(@Param('id') id: string, @Body() { role }: { role: string }) {
        return this.authService.updateUser(id, role);
    }
}
