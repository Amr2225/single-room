import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { z } from "zod"

export class UpdatePasswordDto {
    @IsEmail({}, { message: 'Email must be a valid email address' })
    @IsNotEmpty({ message: 'Email is required' })
    email: string;

    @IsString({ message: 'Password must be a string' })
    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(6, { message: 'Password must be at least 6 characters long' })
    password: string;

    @IsString({ message: 'Token must be a string' })
    @IsNotEmpty({ message: 'Token is required' })
    token: string;
}


export const UpdatePasswordSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    token: z.string().min(1, { message: 'Token is required' }),
}).strict()

export type IUpdatePasswordDto = z.infer<typeof UpdatePasswordSchema>