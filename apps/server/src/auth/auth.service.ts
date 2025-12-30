import { UserService } from '@/user/user.service';
import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { IJwtPayload, ISignInDto } from '@repo/shared-types';
import { compare } from 'bcryptjs';

import { User as UserEntity } from "@/user/entity/user.entity"
import { FastifyReply } from 'fastify';

import moment, { Duration, unitOfTime } from 'moment';
import { hash } from "bcryptjs"


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
    ) { }

    async createRefreshToken(user: UserEntity) {
        const { REFRESH_TOKEN_EXPIRES_IN } = this.generateExpiresIn("REFRESH_TOKEN_EXPIRES_IN");
        const payload: IJwtPayload = {
            user_id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            role: user.role,
        };

        const refreshToken = this.jwtService.sign(payload, { expiresIn: REFRESH_TOKEN_EXPIRES_IN, secret: this.configService.getOrThrow<string>('REFRESH_TOKEN_SECRET') });
        await this.userService.updateUser(user.id, { refresh_token: await hash(refreshToken, 10) });
        return refreshToken;
    }

    async signIn(user: UserEntity, response: FastifyReply) {
        const { ACCESS_TOKEN_EXPIRES_IN, REFRESH_TOKEN_EXPIRES_IN } = this.generateExpiresIn("ACCESS_TOKEN_EXPIRES_IN", "REFRESH_TOKEN_EXPIRES_IN");
        const payload: IJwtPayload = {
            user_id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            role: user.role,
        };

        const accessToken = this.jwtService.sign(payload, { expiresIn: ACCESS_TOKEN_EXPIRES_IN, secret: this.configService.getOrThrow<string>('ACCESS_TOKEN_SECRET') });
        const refreshToken = this.jwtService.sign(payload, { expiresIn: REFRESH_TOKEN_EXPIRES_IN, secret: this.configService.getOrThrow<string>('REFRESH_TOKEN_SECRET') });

        await this.userService.updateUser(user.id, { refresh_token: await hash(refreshToken, 10) });

        this.setCookies(response, 'singleRoomAccessToken', accessToken, ACCESS_TOKEN_EXPIRES_IN);
        this.setCookies(response, 'singleRoomRefreshToken', refreshToken, REFRESH_TOKEN_EXPIRES_IN);
        this.setCookies(response, 'SingleRoomLoggedInAt', moment().toISOString(), moment.duration(1, "day").asMilliseconds());

        return response.status(200).send({ message: 'Login successful' });
    }

    async validateUser(userData: ISignInDto) {
        const user = await this.userService.findOne(undefined, userData.email, true);

        const isPasswordValid = await compare(userData.password, user.password!);
        if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

        return user;
    }

    async verifyUserRefreshToken(refreshToken: string, userId: string) {
        const user = await this.userService.findOne(userId, undefined, true);
        if (!user) throw new UnauthorizedException('User not found');

        // Validate that the refresh token exists
        console.log("REFRESH TOKEN IN PROCESS");
        console.table(user);
        if (!user.refresh_token) throw new UnauthorizedException('Invalid refresh token');
        const isRefreshTokenValid = await compare(refreshToken, user.refresh_token);
        if (!isRefreshTokenValid) throw new UnauthorizedException('Invalid refresh token');

        return user;
    }

    private generateExpiresIn<T extends string>(...envs: T[]): Record<T, number> {
        const result = {} as Record<T, number>;

        for (const key of envs) {
            const expiresIn = this.configService.get<string>(key);
            if (!expiresIn) {
                throw new InternalServerErrorException(`${key} is not set`);
            }

            const [time, unit] = expiresIn.split(" ") as [Duration, unitOfTime.DurationConstructor];
            if (!time || !unit) {
                throw new InternalServerErrorException('JWT_EXPIRES_IN is not valid. It should be like "number unit"');
            }

            result[key] = moment.duration(time, unit).asMilliseconds();
        }

        return result;
    }

    async setCookies(response: FastifyReply, key: string, value: string, expiresIn: number) {
        response.setCookie(key, value, {
            httpOnly: true,
            secure: true, // TODO: Change to false in development
            sameSite: 'lax',
            // expires: moment().add(expiresIn, 'ms').toDate(),
            expires: new Date(Date.now() + expiresIn),
            path: "/"
        });
    }
}
