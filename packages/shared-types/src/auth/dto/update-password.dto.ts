import { z } from "zod"

export const UpdatePasswordSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    token: z.string().min(1, { message: 'Token is required' }),
}).strict()

export type IUpdatePasswordDto = z.infer<typeof UpdatePasswordSchema>