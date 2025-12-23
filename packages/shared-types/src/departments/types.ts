import { UserDepartmentRolesType } from "../auth/types";

export interface IDepartment {
    id: string;
    name: string;
    roles: UserDepartmentRolesType[];
}