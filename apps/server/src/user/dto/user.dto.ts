import { CreateUserSchema } from '@repo/shared-types/auth';
import { createZodDto } from 'nestjs-zod';

export class CreateUserDto extends createZodDto(CreateUserSchema) { }

export class UpdateUserDto extends createZodDto(CreateUserSchema.partial()) { }