import { Reflector } from '@nestjs/core';
import type { UserRoleType, UserDepartmentRolesType } from '@repo/shared-types';


export const USER_ROLE_KEY = 'user_role';
export const DEPARTMENT_ROLES_KEY = 'department_roles';

export const UserRole = Reflector.createDecorator<UserRoleType>({ key: USER_ROLE_KEY });
export const DepartmentRoles = Reflector.createDecorator<UserDepartmentRolesType[]>({ key: DEPARTMENT_ROLES_KEY });

