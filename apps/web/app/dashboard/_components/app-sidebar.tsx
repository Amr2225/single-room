"use client";
import {
  Building2Icon,
  FileCheckIcon,
  FileIcon,
  HistoryIcon,
  LayoutDashboardIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";

import { DepartmentSwitcher } from "./department-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavUser } from "@/components/nav-user";
import { Suspense } from "react";
import { QueryErrorBoundary } from "@/components/QueryErrorBoundary";
import { Skeleton } from "@/components/ui/skeleton";
import { useDepartmentsStore } from "@/store/departments";
import { UserDepartmentRolesType } from "@repo/shared-types";
import { getRolesForPages } from "@/lib/get-roles-for-pages";

const sidebarItems = [
  {
    label: "overview",
    items: [
      {
        icon: <LayoutDashboardIcon className='size-4' />,
        href: "/dashboard",
        name: "dashboard",
      },
      {
        icon: <UsersIcon className='size-4' />,
        href: "/dashboard/manager-view",
        name: "manager view", // TODO: add role for manager
      },
      {
        icon: <Building2Icon className='size-4' />,
        href: "/dashboard/department-board",
        name: "department board",
      },
    ],
  },

  {
    label: "workspace",
    items: [
      {
        icon: <FileIcon className='size-4' />,
        href: "/dashboard/my-decisions",
        name: "my decisions",
        roles: getRolesForPages("/dashboard/my-decisions"),
      },
      {
        icon: <FileCheckIcon className='size-4' />,
        href: "/dashboard/reviews",
        name: "reviews",
        roles: getRolesForPages("/dashboard/reviews"),
      },
    ],
  },

  {
    label: "system",
    items: [
      {
        icon: <ShieldCheckIcon className='size-4' />,
        href: "/dashboard/admin",
        name: "admin",
        roles: getRolesForPages("/dashboard/admin"), // TODO: add role for manager
      },
      {
        icon: <HistoryIcon className='size-4' />,
        href: "/dashboard/audit-trail",
        name: "audit trail",
      },
    ],
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  const { selectedDepartment } = useDepartmentsStore();

  return (
    <Sidebar {...props} collapsible='icon'>
      <SidebarHeader>
        <QueryErrorBoundary
          fallback={({ resetErrorBoundary }) => (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size='lg'
                  className='cursor-pointer'
                  onClick={resetErrorBoundary}
                >
                  <div className='bg-sidebar-muted flex aspect-square size-8 items-center justify-center rounded-lg animate-pulse' />
                  <div className='flex flex-col gap-0.5 leading-none'>
                    <span className='font-medium text-sidebar-foreground/60'>Error loading</span>
                    <span className='text-xs text-sidebar-foreground/40'>Click to retry</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
        >
          <Suspense fallback={<Skeleton className='w-full h-10' />}>
            <DepartmentSwitcher />
          </Suspense>
        </QueryErrorBoundary>
      </SidebarHeader>

      <SidebarContent className='gap-0'>
        {sidebarItems.map((item) => (
          <SidebarGroup key={item.label}>
            <SidebarGroupLabel className='text-sidebar-foreground text-xs opacity-60 capitalize'>
              {item.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => {
                  // const deaprtmdepartments.find((department) => department.id === selectedDepartment.id);
                  // let
                  if (!item.roles)
                    return (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive(item.href)}
                          tooltip={item.name}
                        >
                          <Link
                            href={item.href}
                            className='text-sidebar-foreground text-sm capitalize'
                          >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );

                  if (
                    item.roles.some((role) =>
                      selectedDepartment?.roles.includes(role as UserDepartmentRolesType)
                    )
                  )
                    return (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive(item.href)}
                          tooltip={item.name}
                        >
                          <Link
                            href={item.href}
                            className='text-sidebar-foreground text-sm capitalize'
                          >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={{ name: "John Doe", email: "john.doe@example.com" }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
