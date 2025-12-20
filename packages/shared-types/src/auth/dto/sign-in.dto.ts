import { z } from "zod"

export const SignInSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
}).strict()

export type ISignInDto = z.infer<typeof SignInSchema>
