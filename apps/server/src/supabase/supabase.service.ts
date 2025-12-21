import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
    private supabase: SupabaseClient;

    constructor(private readonly configService: ConfigService) {
        const supabaseURL = this.configService.get('SUPABASE_URL');
        const supabaseServiceKey = this.configService.get('SUPABASE_SERVICE_KEY');

        if (!supabaseURL || !supabaseServiceKey) {
            throw new Error('SUPABASE_URL or SUPABASE_ANON_KEY is not set');
        }

        try {
            this.supabase = createClient<any, any>(supabaseURL, supabaseServiceKey, {
                db: { schema: 'single_room' }
            });

        } catch (error) {
            console.error(error);
            throw new ServiceUnavailableException('Failed to create Supabase client');
        }
    }

    getClient(): SupabaseClient {
        return this.supabase;
    }
}
