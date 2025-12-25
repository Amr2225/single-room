import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { IDepartment, IUser } from '@repo/shared-types';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class DepartmentService {
    constructor(@Inject("SUPABASE_CLIENT") private readonly supabase: SupabaseClient) { }

    async getDepartments(user: IUser): Promise<IDepartment[]> {
        const { data, error } = await this.supabase.from('department_employees').select('roles, department(name, id)').eq('user_id', user.id);
        if (error) throw new BadRequestException(error.message);

        return data.map((item: any) => ({
            id: item.department.id,
            name: item.department.name,
            roles: item.roles,
        }));

    }
}
