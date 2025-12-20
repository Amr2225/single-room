import { z } from "zod"

export const UpdateUserSchema = z.object({
    id: z.string({ message: 'ID must be a string' }),
    role: z.enum(['manager', 'user'], { message: 'Role must be either "manager" or "user"' }),
}).strict()

export type IUpdateUserDto = z.infer<typeof UpdateUserSchema>