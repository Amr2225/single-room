import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import type { ISignInDto } from '@repo/shared-types';
import { z } from "zod"

export class SignInDto implements ISignInDto {
    @IsEmail({}, { message: 'Email must be a valid email address' })
    @IsNotEmpty({ message: 'Email is required' })
    email: string

    @IsString({ message: 'Password must be a string' })
    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(6, { message: 'Password must be at least 6 characters long' })
    password: string;
}

export const SignInSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
}).strict()


export type IIsignInDto = z.infer<typeof SignInSchema>