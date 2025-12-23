export const api = {
    getUsers: async (): Promise<any[]> => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/users`).then(res => res.json());

        if (!response.ok) {
            throw new Error("API Failed");
        }

        return response;
    },
};