/**
 * Authentication-related types shared between backend and frontend
 */

export interface ISignInDto {
    email: string;
    password: string;
}

export interface ISignUpDto {
    email: string;
    // password: string;
    name: string;
    role: string;
}

export interface IResetPasswordDto {
    email: string;
}

export interface IVerifyOtpDto {
    email: string;
    token: string;
}

export interface IUpdatePasswordDto {
    email: string;
    password: string;
    token: string;
}

export interface IUser {
    id: string;
    email: string;
    role: string;
    name: string;
    user_metadata?: {
        [key: string]: unknown;
    };
    app_metadata?: {
        [key: string]: unknown;
    };
}

/**
 * Auth response types from Supabase
 */
export interface IAuthResponse {
    user: {
        id: string;
        email?: string;
        user_metadata?: {
            name?: string;
            [key: string]: unknown;
        };
    } | null;
    session: {
        access_token: string;
        refresh_token: string;
        expires_in: number;
        expires_at?: number;
        token_type: string;
        user: {
            id: string;
            email?: string;
        };
    } | null;
}

