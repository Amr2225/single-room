import { IDepartment } from "@repo/shared-types";

export const departmentApi = {
    getDepartments: async (): Promise<IDepartment[]> => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/department`, { credentials: 'include' })
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;
    },
    getDepartmentsServer: async (): Promise<IDepartment[]> => {
        const { cookies } = await import("next/headers");
        const cookieStore = await cookies();
        const secureToken = cookieStore.get("__Secure-token")?.value;

        const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/department`, {
            headers: {
                Authorization: `Bearer ${secureToken}`,
                Cookie: secureToken ? `__Secure-token=${secureToken}` : "",
            },
            credentials: "include",
            cache: "no-store",
        })
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;
    }
};