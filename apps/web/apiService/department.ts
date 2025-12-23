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
};