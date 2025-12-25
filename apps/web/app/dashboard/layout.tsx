import ThemeSwitcher from "@/components/theme-switcher";
import { AppSidebar } from "./_components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import { getQueryClient } from "@/lib/get-query-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { departmentApi } from "@/apiService/department";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  // Server-side prefeth
  try {
    void (await queryClient.prefetchQuery({
      queryKey: ["departments"],
      queryFn: departmentApi.getDepartmentsServer,
    }));

    console.log("✅ Server prefetch successful - departments data is ready");
  } catch (error) {
    console.error("❌ Server prefetch failed:", error);
  }

  return (
    <SidebarProvider>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <AppSidebar />
      </HydrationBoundary>
      <SidebarInset>
        <header className='bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4'>
          <SidebarTrigger className='-ml-1 text-foreground' />
          <Separator orientation='vertical' className='mr-2 h-4' />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className='hidden md:block'>
                <BreadcrumbLink href='#'>Building Your Application</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className='hidden md:block' />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Fetching</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className='ml-auto'>
            <ThemeSwitcher />
          </div>
        </header>
        {/* <div className='flex flex-1 flex-col gap-4 p-4'>
          {Array.from({ length: 24 }).map((_, index) => (
            <div key={index} className='bg-muted/50 aspect-video h-12 w-full rounded-lg' />
          ))}
        </div> */}
        <main className='flex flex-1 flex-col gap-4 p-4'>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
