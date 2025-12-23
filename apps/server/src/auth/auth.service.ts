import { BadRequestException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { SupabaseService } from 'src/supabase/supabase.service';


@Injectable()
export class AuthService {
    constructor(private readonly supabaseService: SupabaseService) { }

    async signIn(email: string, password: string) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            if (error?.status) throw new BadRequestException(error.message);
            throw new ServiceUnavailableException("Failed to connect to Supabase");
        }

        return data;
    }

    async signUp(email: string, name: string, role: string) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.auth.admin.createUser({
            email,
            role: role,
            user_metadata: {
                name,
            },
        });

        if (error) {
            throw new BadRequestException(error.message);
        }
        return data;
    }

    async resetPassword(email: string) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: 'http://localhost:3001/auth/callback',
        });

        if (error) {
            throw new BadRequestException(error.message);
        }
        return data;
    }

    async verifyOtp(email: string, token: string) {
        const supabase = this.supabaseService.getClient();
        const { data: verifyData, error: verifyError } = await supabase.auth.verifyOtp({
            type: 'recovery',
            email,
            token,
        });

        if (verifyError) {
            throw new BadRequestException(verifyError.message);
        }
        return verifyData;
    }

    async updatePassword(email: string, password: string) {
        const supabase = this.supabaseService.getClient();
        const { data: updateData, error: updateError } = await supabase.auth.updateUser({
            email,
            password,
        });

        if (updateError) {
            throw new BadRequestException(updateError.message);
        }
        return updateData;
    }

    async updatePasswordWithOtp(email: string, password: string, token: string) {
        // Verify OTP first
        await this.verifyOtp(email, token);
        await this.updatePassword(email, password);

        return {
            message: 'Password updated successfully',
        };
    }

    async getUsers() {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.from('test').select('*');

        if (error) {
            throw new BadRequestException(error.message);
        }
        return data;
    }

    async updateUser(id: string, role: string) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase.auth.admin.updateUserById(id, {
            user_metadata: {
                role,
            },
        });

        if (error) {
            throw new BadRequestException(error.message);
        }
        return data;
    }


    // async verifySession(@Req() req: FastifyRequest) {
    //     const supabase = this.supabaseService.getClient();
    //     const { data, error } = await supabase.auth.getUser(token);

    //     if (error) {
    //         throw new BadRequestException(error.message);
    //     }
    //     return data;
    // }
}
