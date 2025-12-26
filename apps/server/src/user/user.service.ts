import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from "typeorm";

import { User } from './entity/user.entity';
import type { ICreateUserDto } from '@repo/shared-types';
import { hash } from "bcryptjs"
import { ConfigService } from '@nestjs/config';

import moment, { Duration, unitOfTime } from "moment"

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepository: Repository<User>,
        private readonly configService: ConfigService
    ) { }

    async findAll(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async findOne(id?: string, email?: string): Promise<User> {
        if (!id && !email) {
            throw new BadRequestException('Either id or email must be provided');
        }

        let user: User | null = null;
        if (id) user = await this.userRepository.findOne({ where: { id }, select: ['id', 'email', 'password', 'first_name', 'last_name', 'role', 'created_at', 'updated_at'] });
        else user = await this.userRepository.findOne({ where: { email }, select: ['id', 'email', 'password', 'first_name', 'last_name', 'role', 'created_at', 'updated_at'] });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async create(user: ICreateUserDto): Promise<User> {
        const hashedPassword = await hash(user.password, 10);

        const newUser = this.userRepository.create({
            ...user,
            password: hashedPassword,
            ...this.generateOtp(),
        });

        return await this.userRepository.save(newUser);
    }

    async throwError() {
        throw new BadRequestException('Test error');
    }

    private generateOtp(): { otp: string, otp_expires_at: Date } {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Check if the OTP_EXPIRES_IN is set in the env
        const OTP_EXPIRES_IN = this.configService.get<string>('OTP_EXPIRES_IN')
        if (!OTP_EXPIRES_IN) {
            throw new InternalServerErrorException('OTP_EXPIRES_IN is not set');
        }

        // Check if the env format is valid
        const [time, unit] = OTP_EXPIRES_IN.split(" ") as [Duration, unitOfTime.DurationConstructor];
        if (!time || !unit) {
            throw new InternalServerErrorException('OTP_EXPIRES_IN is not valid. It should be like "number unit"');
        }

        const otp_expires_at = moment().add(time, unit).toDate();

        return { otp, otp_expires_at };
    }

}
