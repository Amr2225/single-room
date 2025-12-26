import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { ICreateDecisionDto, IDecision } from '@repo/shared-types';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class DecisionsService {
    constructor(@Inject("SUPABASE_CLIENT") private readonly supabase: SupabaseClient) { }

    async getDecisions(userId: string, department_id: string): Promise<IDecision[]> {
        const { data, error } = await this.supabase.from('decisions_data').select('*').eq('initiator_id', userId).eq("department_id", department_id)
        if (error) throw new BadRequestException(error.message);

        if (data.length === 0) return [];
        return data
    }

    async createDecision(decision: ICreateDecisionDto): Promise<IDecision> {
        const { data, error } = await this.supabase.from('decisions').insert(decision).select().single();
        if (error) throw new BadRequestException(error.message);

        return data;
    }

    async getSingleDecision(id: string): Promise<IDecision> {
        const { data, error } = await this.supabase.from('decisions_data').select('*').eq('id', id).single();
        if (error) throw new BadRequestException(error.message);


        return data;
    }
}
