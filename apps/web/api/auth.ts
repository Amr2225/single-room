import { ErrorResponse } from "@repo/shared-types";

export const auth = {
    signIn: async (email: string, password: string) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/auth/sign-in`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data: ErrorResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return response.json();
    },
};