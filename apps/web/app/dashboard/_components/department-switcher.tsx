"use client";

import * as React from "react";
import { Check, ChevronsUpDown, GalleryVerticalEnd } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { useSuspenseQuery } from "@tanstack/react-query";
import { departmentApi } from "@/apiService/department";
import { useDepartmentsStore } from "@/store/departments";
import { IDepartment } from "@repo/shared-types";

export function DepartmentSwitcher() {
  const { data: departments } = useSuspenseQuery({
    queryKey: ["departments"],
    queryFn: departmentApi.getDepartments,
  });

  const { setSelectedDepartment, selectedDepartment } = useDepartmentsStore();

  React.useEffect(() => {
    if (departments) {
      setSelectedDepartment(departments[0] as IDepartment);
    }
  }, []);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            >
              <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
                <GalleryVerticalEnd className='size-4' />
              </div>
              <div className='flex flex-col gap-0.5 leading-none'>
                <span className='font-medium'>Department</span>
                {/* <span className='font-medium'>{selectedDepartment}</span> */}
                <span className=''>{selectedDepartment?.name}</span>
              </div>
              <ChevronsUpDown className='ml-auto' />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-(--radix-dropdown-menu-trigger-width)' align='start'>
            {departments.map((department) => (
              <DropdownMenuItem
                key={department.id}
                onSelect={() => setSelectedDepartment(department)}
              >
                {department.name}{" "}
                {department.name === selectedDepartment?.name && <Check className='ml-auto' />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
