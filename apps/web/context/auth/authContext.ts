import { IAuthContext } from "@/types/auth/authContext.types";
import { createContext } from "react";

export const AuthContext = createContext<IAuthContext>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    login: () => { },
    logout: () => { },
});