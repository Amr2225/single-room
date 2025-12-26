import { createParamDecorator, ExecutionContext } from '@nestjs/common';
// import type { User } from '@repo/shared-types';
import { User as UserEntity } from "@/user/entity/user.entity"

export const User = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): UserEntity => {
        const request = ctx.switchToHttp().getRequest();
        return request.user as UserEntity;
    },
);

