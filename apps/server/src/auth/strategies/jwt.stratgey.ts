import { UserService } from "@/user/user.service";
import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { IJwtPayload } from "@repo/shared-types";
import { FastifyRequest } from "fastify";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        @Inject(ConfigService) configService: ConfigService,
        private readonly userService: UserService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: FastifyRequest) => request?.cookies?.singleRoomAccessToken ?? null,
            ]),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('ACCESS_TOKEN_SECRET'),
        });
    }

    async validate(payload: IJwtPayload) {
        console.log("payload", payload);
        return await this.userService.findOne(payload.user_id);
    }
}