import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { IDepartment, IUser } from '@repo/shared-types';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class DepartmentService {
    constructor(@Inject("SUPABASE_CLIENT") private readonly supabase: SupabaseClient) { }

    async getDepartments(user: IUser): Promise<IDepartment[]> {
        const { data, error } = await this.supabase.from('department_employees').select('id, roles, department(name)').eq('user_id', user.id);
        if (error) throw new BadRequestException(error.message);

        console.log("data", data);
        return data.map((item: any) => ({
            id: item.id,
            name: item.department.name,
            roles: item.roles,
        }));

    }
}
