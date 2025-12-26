import { z } from "zod"

export const SignInSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    password: z.string().min(1, { message: 'Password is required' }),
}).strict()

export type ISignInDto = z.infer<typeof SignInSchema>
