import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@auth/guards/auth.guard';
import { IDecision } from '@repo/shared-types';
import { DecisionsService } from './decisions.service';
import type { ICreateDecisionDto, IUser } from '@repo/shared-types';
import { User } from '@/auth/decorators/user.decorator';
import { DepartmentRoles } from '@/auth/decorators/role.decorator';

@Controller('decisions')
@UseGuards(AuthGuard)
export class DecisionsController {
    constructor(private readonly decisionsService: DecisionsService) { }

    @Get(":department_id")
    @DepartmentRoles(['Initiator'])
    async getDecisions(@User() user: IUser, @Param('department_id') department_id: string): Promise<IDecision[]> {
        console.log("department_id", department_id);
        return await this.decisionsService.getDecisions(user.id, department_id);
    }


    @Get('details/:id')
    @DepartmentRoles(['Initiator'])
    async getSingleDecision(@Param('id') id: string): Promise<IDecision> {
        return await this.decisionsService.getSingleDecision(id);
    }

    @Post('create')
    @DepartmentRoles(['Initiator'])
    async createDecision(@Body() decision: ICreateDecisionDto): Promise<IDecision> {
        return await this.decisionsService.createDecision(decision);
    }
}

