import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module';
import { DepartmentModule } from './department/department.module';
import { DecisionsController } from './decisions/decisions.controller';
import { DecisionsModule } from './decisions/decisions.module';

@Module({
  imports: [AuthModule, ConfigModule.forRoot(), SupabaseModule, DepartmentModule, DecisionsModule],
  controllers: [AppController, DecisionsController],
  providers: [AppService],
})
export class AppModule { }
