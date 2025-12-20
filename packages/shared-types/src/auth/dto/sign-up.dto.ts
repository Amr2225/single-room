import { z } from "zod"

export const SignUpSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    name: z.string({ message: 'Name must be a string' }),
    role: z.enum(['manager', 'user'], { message: 'Role must be either "manager" or "user"' }),
}).strict()

export type ISignUpDto = z.infer<typeof SignUpSchema>