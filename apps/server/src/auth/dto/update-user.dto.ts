import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class UpdateUserDto {
    @IsString({ message: 'ID must be a string' })
    @IsNotEmpty({ message: 'ID is required' })
    id: string;

    @IsString({ message: 'Role must be a string' })
    @IsNotEmpty({ message: 'Role is required' })
    @IsIn(['admin', 'user'], { message: 'Role must be either "admin" or "user"' })
    role: string;
}

