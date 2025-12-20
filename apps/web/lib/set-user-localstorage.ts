import { SignInResponseDTO } from '@repo/shared-types';

export const USER_LOCALSTORAGE_KEY = 'user';
export function setUserLocalstorage(user: SignInResponseDTO) {
    return localStorage.setItem(USER_LOCALSTORAGE_KEY, JSON.stringify(user));
}

export function getUserLocalstorage(): SignInResponseDTO | null {
    const user = localStorage.getItem(USER_LOCALSTORAGE_KEY);

    if (!user) return null;
    return JSON.parse(user);
}
