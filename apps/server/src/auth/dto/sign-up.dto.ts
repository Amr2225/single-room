import { IsEmail, IsNotEmpty, IsString, IsIn } from 'class-validator';
import type { ISignUpDto } from '@repo/shared-types';

export class SignUpDto implements ISignUpDto {
    @IsEmail({}, { message: 'Email must be a valid email address' })
    @IsNotEmpty({ message: 'Email is required' })
    email: string

    @IsString({ message: 'Name must be a string' })
    @IsNotEmpty({ message: 'Name is required' })
    name: string;

    @IsString({ message: 'Role must be a string' })
    @IsNotEmpty({ message: 'Role is required' })
    @IsIn(['admin', 'user'], { message: 'Role must be either "admin" or "user"' })
    role: string;
}

