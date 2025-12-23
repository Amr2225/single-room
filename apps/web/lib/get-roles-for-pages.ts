import { UserDepartmentRolesType } from "@repo/shared-types";

export const getRolesForPages = (path: string): UserDepartmentRolesType[] | undefined => {
    switch (path) {
        case "/dashboard/my-decisions":
            return ["Initiator"];
        case "/dashboard/reviews":
            return ["Reviewer", "Approver"];
        case "/dashboard/admin":
            return ["Department Admin"];
        default:
            return undefined;
    }
}