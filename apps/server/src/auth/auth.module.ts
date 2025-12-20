import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthGuard } from './guards/auth.guard';
import { SupabaseModule } from 'src/supabase/supabase.module';

@Module({
  providers: [AuthService, AuthGuard],
  controllers: [AuthController],
  imports: [SupabaseModule],
  exports: [AuthGuard],
})
export class AuthModule { }
