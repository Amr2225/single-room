import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
// import { SupabaseService } from "src/supabase/supabase.service";
import type { IUser, UserDepartmentRolesType } from "@repo/shared-types";
import { Reflector } from "@nestjs/core";
import { DEPARTMENT_ROLES_KEY, USER_ROLE_KEY } from "../decorators/role.decorator";
// import { SupabaseClient } from "@supabase/supabase-js";
// import { SupabaseService } from "src/supabase/supabase.service";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        // const supabase = this.supabaseService.getClient();
        const request = context.switchToHttp().getRequest();
        // const token = this.extractTokenFromHeader(request);
        const token = request.cookies?.['__Secure-token'];
        const departmentId = request.headers['x-department-id'] as string;

        if (!token) throw new UnauthorizedException('No token provided');

        // const user = await this.validateToken(token);
        const user: IUser = {
            id: '1',
            email: 'test@test.com',
            role: 'user',
            first_name: 'Test',
            last_name: 'Test',
            department_metadata: [],
            user_metadata: {},
            app_metadata: {},
        }
        request.user = user;

        const requiredUserRole = this.reflector.getAllAndOverride<"manager" | "user">(USER_ROLE_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        const requiredDepartmentRoles = this.reflector.getAllAndOverride<UserDepartmentRolesType[]>(DEPARTMENT_ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        const userDepartmentRoles = this.getUserDepartmentRoles(user, departmentId);

        console.log("requiredUserRole", requiredUserRole);
        if (requiredUserRole && user.role !== requiredUserRole) {
            throw new ForbiddenException('You are not authorized to access this resource');
        }

        if (requiredDepartmentRoles && !requiredDepartmentRoles.some(role => userDepartmentRoles.includes(role))) {
            throw new ForbiddenException('You do not have the required department role to access this resource');
        }

        return true;
    }

    private getUserDepartmentRoles(user: IUser, departmentId: string): string[] {
        const userDepartmentMetadata = user.department_metadata;
        if (!userDepartmentMetadata) return [];

        return user.department_metadata.find(department => department.department_id === departmentId)?.roles_in_department ?? [];
    }

    // private async validateToken(token: string): Promise<IUser> {
    //     const supabase = this.supabaseService.getClient();
    //     const { data, error } = await supabase.auth.getUser(token);
    //     console.log("data", data);

    //     if (error || !data.user) {
    //         throw new ForbiddenException(error?.message || 'Invalid token');
    //     }


    //     const { data: userRoles } = await supabase.from('users_with_roles_view').select("*").eq('id', data.user.id);
    //     const userData = userRoles?.[0]
    //     console.log("userData", userData);

    //     if (!userData) {
    //         throw new ForbiddenException('You are not in the current organization');
    //     }

    //     // Transform Supabase user to our User type
    //     const user: IUser = {
    //         id: userData.id,
    //         email: userData.email ?? "",
    //         role: userData.user_role as "manager" | "user",
    //         first_name: userData.first_name ?? "",
    //         last_name: userData.last_name ?? "",
    //         department_metadata: userData.department_metadata,

    //         user_metadata: userData.user_metadata,
    //         app_metadata: userData.app_metadata,
    //     };

    //     return user;
    // }
}