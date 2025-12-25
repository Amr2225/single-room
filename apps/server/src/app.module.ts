import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module';
import { DepartmentModule } from './department/department.module';
import { DecisionsModule } from './decisions/decisions.module';

@Module({
  imports: [AuthModule, ConfigModule.forRoot(), SupabaseModule, DepartmentModule, DecisionsModule],
})
export class AppModule { }
