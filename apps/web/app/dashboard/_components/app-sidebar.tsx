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

const departments = ["IT", "HR", "Finance"];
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
        name: "manager view",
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
      },
      {
        icon: <FileCheckIcon className='size-4' />,
        href: "/dashboard/reviews",
        name: "reviews",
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

  return (
    <Sidebar {...props} collapsible='icon'>
      <SidebarHeader>
        <DepartmentSwitcher departments={departments} defaultDepartment={departments[0] || ""} />
      </SidebarHeader>

      <SidebarContent className='gap-0'>
        {sidebarItems.map((item) => (
          <SidebarGroup key={item.label}>
            <SidebarGroupLabel className='text-sidebar-foreground text-xs opacity-60 capitalize'>
              {item.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.name}>
                      <Link href={item.href} className='text-sidebar-foreground text-sm capitalize'>
                        <span>{item.icon}</span>
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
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
