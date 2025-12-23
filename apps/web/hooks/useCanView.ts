import { getRolesForPages } from "@/lib/get-roles-for-pages";
import { useDepartmentsStore } from "@/store/departments";

export const useCanView = (path: string): boolean => {
    const { selectedDepartment } = useDepartmentsStore();
    const currentPageRoles = getRolesForPages(path);
    const canView = currentPageRoles?.some((role) => selectedDepartment?.roles.includes(role));

    return canView ?? false;
};