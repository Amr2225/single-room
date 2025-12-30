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

export enum UserRoleEnum {
    USER = "user",
    MANAGER = "manager",
}

export enum ProvidersEnum {
    GOOGLE = "google",
    EMAIL = "email",
}

export interface IJwtPayload {
    user_id: string;
    first_name: string;
    last_name: string;
    email: string;
    role: UserRoleType;
}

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