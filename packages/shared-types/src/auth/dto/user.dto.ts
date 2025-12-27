import { UserRoleEnum } from "../types";
import { z } from "zod";

export const CreateUserSchema = z.object({
    email: z.email({ message: 'Email must be a valid email address' }),
    first_name: z.string().min(1, { message: 'First name is required' }),
    last_name: z.string().min(1, { message: 'Last name is required' }),
    role: z.enum(UserRoleEnum, { message: 'Role must be either "manager" or "user"' }).default(UserRoleEnum.USER),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    refresh_token: z.string().optional().nullable(),
}).strict()


export type ICreateUserDto = z.infer<typeof CreateUserSchema>