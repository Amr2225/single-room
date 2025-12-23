import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
    private supabase: SupabaseClient;
    private supabaseAdmin: SupabaseClient;

    constructor(private readonly configService: ConfigService) {
        const supabaseURL = this.configService.get('SUPABASE_URL');
        const supabaseAnonKey = this.configService.get('SUPABASE_ANON_KEY');
        const supabaseServiceKey = this.configService.get('SUPABASE_SERVICE_KEY');

        if (!supabaseURL || !supabaseAnonKey || !supabaseServiceKey) {
            throw new Error('SUPABASE_URL or SUPABASE_ANON_KEY or SUPABASE_SERVICE_KEY is not set');
        }

        try {
            this.supabase = createClient<any, any>(supabaseURL, supabaseAnonKey, {
                db: { schema: 'single_room' },
            });

            this.supabaseAdmin = createClient<any, any>(supabaseURL, supabaseServiceKey);

        } catch (error) {
            console.error(error);
            throw new ServiceUnavailableException('Failed to create Supabase client');
        }
    }

    getClient(): SupabaseClient {
        return this.supabase;
    }
    getAdminClient(): SupabaseClient {
        return this.supabaseAdmin;
    }
}
