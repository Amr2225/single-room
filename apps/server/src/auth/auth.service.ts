import { UserService } from '@/user/user.service';
import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { IJwtPayload, ISignInDto } from '@repo/shared-types';
import { compare } from 'bcryptjs';

import { User as UserEntity } from "@/user/entity/user.entity"
import { FastifyReply } from 'fastify';

import moment, { Duration, unitOfTime } from 'moment';


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
    ) { }

    async signIn(user: UserEntity, response: FastifyReply) {
        const expiresIn = this.generateExpiresIn();
        const payload: IJwtPayload = {
            user_id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            role: user.role,
        };

        const accessToken = this.jwtService.sign(payload, { expiresIn, secret: this.configService.getOrThrow<string>('JWT_SECRET') });

        response.cookie('singleRoomToken', accessToken, {
            httpOnly: true,
            secure: true, // TODO: Change to false in development
            sameSite: 'strict',
            expires: new Date(Date.now() + expiresIn)
        });
    }

    async validateUser(userData: ISignInDto) {
        const user = await this.userService.findOne(undefined, userData.email);

        const isPasswordValid = await compare(userData.password, user.password);
        if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

        return user;
    }

    private generateExpiresIn(): number {
        const JWT_EXPIRES_IN = this.configService.get<string>('JWT_EXPIRES_IN')
        if (!JWT_EXPIRES_IN) {
            throw new InternalServerErrorException('JWT_EXPIRES_IN is not set');
        }

        const [time, unit] = JWT_EXPIRES_IN.split(" ") as [Duration, unitOfTime.DurationConstructor];
        if (!time || !unit) {
            throw new InternalServerErrorException('JWT_EXPIRES_IN is not valid. It should be like "number unit"');
        }

        return moment.duration(time, unit).asMilliseconds();
    }
}
