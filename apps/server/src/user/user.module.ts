import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';

// DB
import { User } from './entity/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { APP_PIPE } from '@nestjs/core';
// import { ZodValidationPipe } from 'nestjs-zod';

@Module({
  providers: [UserService],
  controllers: [UserController],
  imports: [TypeOrmModule.forFeature([User])],
  exports: [UserService]
})
export class UserModule { }

