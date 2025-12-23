import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { IDepartment } from '@repo/shared-types';
import { DepartmentService } from './department.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('department')
@UseGuards(AuthGuard)
export class DepartmentController {
    constructor(private readonly departmentService: DepartmentService) { }

    @Get()
    async getDepartments(@Req() request: any): Promise<IDepartment[]> {
        return await this.departmentService.getDepartments(request.user);
    }
}
