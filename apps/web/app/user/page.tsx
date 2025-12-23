import { api } from "@/apiService/api";
import User from "@/components/user";
import { getQueryClient } from "@/lib/get-query-client";
import { QueryErrorBoundary } from "@/components/QueryErrorBoundary";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

export default async function UsersPage() {
  const queryClient = getQueryClient();

  void (await queryClient.prefetchQuery({
    queryKey: ["users"],
    queryFn: api.getUsers,
  }));

  return (
    <div>
      <QueryErrorBoundary>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <Suspense fallback={<div>Loading...</div>}>
            <User />
          </Suspense>
        </HydrationBoundary>
      </QueryErrorBoundary>
    </div>
  );
}
