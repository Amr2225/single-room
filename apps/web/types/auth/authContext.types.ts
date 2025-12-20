import { IUser, SignInResponseDTO } from "@repo/shared-types";
import { UseMutateFunction } from "@tanstack/react-query";

export interface IAuthContext {
    user: SignInResponseDTO | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: UseMutateFunction<any, Error, {
        email: string;
        password: string;
    }, unknown>
    logout: () => void;
}