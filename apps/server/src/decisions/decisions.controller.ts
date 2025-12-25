import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@auth/guards/auth.guard';
import { IDecision } from '@repo/shared-types';
import { DecisionsService } from './decisions.service';
import type { ICreateDecisionDto, IUser } from '@repo/shared-types';
import { User } from '@/auth/decorators/user.decorator';

@Controller('decisions')
@UseGuards(AuthGuard)
export class DecisionsController {
    constructor(private readonly decisionsService: DecisionsService) { }

    @Get()
    async getDecisions(@User() user: IUser): Promise<IDecision[]> {
        return await this.decisionsService.getDecisions(user.id);
    }


    @Get(':id')
    async getSingleDecision(@Param('id') id: string): Promise<IDecision> {
        return await this.decisionsService.getSingleDecision(id);
    }

    @Post('create')
    async createDecision(@Body() decision: ICreateDecisionDto): Promise<IDecision> {
        return await this.decisionsService.createDecision(decision);
    }
}

