import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.dto';
import { JwtStrategyGuard } from '@/auth/guards/jwt-stratgey.guard';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    @UseGuards(JwtStrategyGuard)
    async getUsers() {
        return this.userService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.userService.findOne(id);
    }

    @Post()
    async create(@Body() user: CreateUserDto) {
        return await this.userService.create(user);
    }

    @Get('throw-error')
    async throwError() {
        return this.userService.throwError();
    }
}
