import { Module } from '@nestjs/common';
import { DepartmentController } from './department.controller';
import { DepartmentService } from './department.service';
import { SupabaseModule } from 'src/supabase/supabase.module';

@Module({
  controllers: [DepartmentController],
  providers: [DepartmentService],
  imports: [SupabaseModule]
})
export class DepartmentModule { }
