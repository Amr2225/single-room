import { Module, Scope } from '@nestjs/common';
import { SupabaseService } from './supabase.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { REQUEST } from '@nestjs/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Module({
  providers: [
    {
      provide: "SUPABASE_CLIENT",
      scope: Scope.REQUEST,
      inject: [REQUEST, ConfigService],
      useFactory: (request: any, configService: ConfigService): SupabaseClient<any, any> => {
        const supabaseUrl = configService.get<string>('SUPABASE_URL') ?? '';
        const supabaseAnonKey = configService.get<string>('SUPABASE_ANON_KEY') ?? '';
        const token = request.cookies?.['__Secure-token'];

        const client = createClient(supabaseUrl, supabaseAnonKey, {
          db: { schema: 'single_room' },
          global: token
            ? { headers: { Authorization: `Bearer ${token}` } }
            : undefined,
        });

        return client;
      }
    },
    SupabaseService
  ],
  exports: ["SUPABASE_CLIENT", SupabaseService],
  imports: [ConfigModule]
})
export class SupabaseModule { }
