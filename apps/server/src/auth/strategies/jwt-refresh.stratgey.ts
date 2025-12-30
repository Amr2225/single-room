import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { FastifyRequest } from "fastify";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { IJwtPayload } from "@repo/shared-types";
import { AuthService } from "../auth.service";

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(
        @Inject(ConfigService) configService: ConfigService,
        private readonly authService: AuthService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: FastifyRequest) => (request?.cookies?.singleRoomRefreshToken || request.headers.authorization?.split(' ')[1]) ?? null,
            ]),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('REFRESH_TOKEN_SECRET'),
            passReqToCallback: true,
        });
    }

    async validate(request: FastifyRequest, payload: IJwtPayload) {
        const refreshToken = request.cookies?.singleRoomRefreshToken || request.headers.authorization?.split(' ')[1] as string;
        return await this.authService.verifyUserRefreshToken(refreshToken, payload.user_id);
    }
}