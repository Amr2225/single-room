import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { SupabaseService } from "src/supabase/supabase.service";
import type { IUser } from "@repo/shared-types";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "../decorators/role.decorator";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly supabaseService: SupabaseService, private readonly reflector: Reflector) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('No token provided');
        }

        const user = await this.validateToken(token);

        // Attach user to request object for use in controllers
        request.user = user;

        const allowdRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        console.log("user role", user.role);
        console.log("allowed roles", allowdRoles);


        if (allowdRoles && !allowdRoles.includes(user.role)) {
            throw new ForbiddenException('You are not authorized to access this resource');
        }

        return true;
    }

    private extractTokenFromHeader(request: any): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }

    private async validateToken(token: string): Promise<IUser> {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            throw new ForbiddenException(error?.message || 'Invalid token');
        }

        // Transform Supabase user to our User type
        const user: IUser = {
            id: data.user.id,
            email: data.user.email ?? "",
            role: data.user.role ?? "",
            name: data.user.user_metadata.name ?? "",

            user_metadata: data.user.user_metadata,
            app_metadata: data.user.app_metadata,
        };

        return user;
    }
}