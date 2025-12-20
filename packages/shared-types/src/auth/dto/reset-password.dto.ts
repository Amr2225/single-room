import { z } from "zod"

export const ResetPasswordSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
}).strict()

export type IResetPasswordDto = z.infer<typeof ResetPasswordSchema>
