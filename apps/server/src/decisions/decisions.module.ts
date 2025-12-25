import { Module } from '@nestjs/common';
import { DecisionsService } from './decisions.service';
import { SupabaseModule } from 'src/supabase/supabase.module';
import { DecisionsController } from './decisions.controller';

@Module({
  providers: [DecisionsService],
  controllers: [DecisionsController],
  imports: [SupabaseModule]
})
export class DecisionsModule { }
