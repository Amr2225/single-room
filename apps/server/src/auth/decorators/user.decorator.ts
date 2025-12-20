import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { IUser } from '@repo/shared-types';

export const User = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): IUser => {
        const request = ctx.switchToHttp().getRequest();
        return request.user;
    },
);

