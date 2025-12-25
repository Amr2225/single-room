import { getQueryClient } from "@/lib/get-query-client";
import { getDecisions } from "@/apiService/decisions";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { Suspense } from "react";
import { QueryErrorBoundary } from "@/components/QueryErrorBoundary";
import { Skeleton } from "@/components/ui/skeleton";

export default async function MyDecisionLayout({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  void (await queryClient.prefetchQuery({
    queryKey: ["decision"],
    queryFn: getDecisions,
  }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QueryErrorBoundary>
        <Suspense fallback={<Skeleton className='w-full h-10' />}>{children}</Suspense>
      </QueryErrorBoundary>
    </HydrationBoundary>
  );
}
