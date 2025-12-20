/**
 * Authentication-related types shared between backend and frontend
 */

export interface IVerifyOtpDto {
    email: string;
    token: string;
}

export interface IDepartmentMetadata {
    department_id: string;
    department_name: string;
    roles_in_department: UserDepartmentRolesType[];
}

export type UserDepartmentRolesType = "Initiator" | "Reviewer" | "Approver" | "Department Admin";
export type UserRoleType = "user" | "manager";


export interface IUser {
    id: string;
    email: string;
    first_name: string;
    role: UserRoleType;
    last_name: string;
    department_metadata: IDepartmentMetadata[];
    user_metadata?: {
        [key: string]: unknown;
    };
    app_metadata?: {
        [key: string]: unknown;
    };
}

export interface SignInResponseDTO {
    user_id: string;
    email: string;
    role: UserRoleType;
}

/**
 * Auth response types from Supabase
 */
// export interface IAuthResponse {
//     user: {
//         id: string;
//         email?: string;
//         user_metadata?: {
//             name?: string;
//             [key: string]: unknown;
//         };
//     } | null;
//     session: {
//         access_token: string;
//         refresh_token: string;
//         expires_in: number;
//         expires_at?: number;
//         token_type: string;
//         user: {
//             id: string;
//             email?: string;
//         };
//     } | null;
// }

