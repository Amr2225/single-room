import { CreateUserSchema } from '@repo/shared-types/auth';
import { createZodDto } from 'nestjs-zod';

export class CreateUserDto extends createZodDto(CreateUserSchema) { }