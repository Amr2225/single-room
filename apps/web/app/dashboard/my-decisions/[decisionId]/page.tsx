"use client";
import { getSingleDecision } from "@/apiService/decisions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeftIcon, Lock, LockOpen } from "lucide-react";
import Link from "next/link";
import { use } from "react";
import Description from "../_components/description";
import InlineTabs from "../_components/inline-tabs";

export default function DecisionDetailPage({
  params,
}: {
  params: Promise<{ decisionId: string }>;
}) {
  const { decisionId } = use(params);

  const { data } = useSuspenseQuery({
    queryKey: ["decision", decisionId],
    queryFn: () => getSingleDecision(decisionId),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "Pending":
        return "bg-amber-100/70 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    }
  };

  return (
    <div className='mt-2 px-5'>
      <Button variant='ghost' size='sm' className='pl-0!' asChild>
        <Link href='/dashboard/my-decisions'>
          <ArrowLeftIcon className='size-4' />
          Back
        </Link>
      </Button>
      <div className='space-y-2'>
        <h1 className='text-xl font-bold capitalize'>{data.decision}</h1>
        <div className='flex items-center gap-2'>
          <span
            className={cn(
              "text-sm text-muted-foreground border py-1 px-2 rounded-lg",
              getStatusColor(data.status)
            )}
          >
            Status: {data.status}
          </span>

          <div className='flex items-center gap-2'>
            {data.is_final ? <Lock className='size-4' /> : <LockOpen className='size-4' />}
            <span className='text-sm text-muted-foreground'>
              Final: {data.is_final ? "Yes" : "No"}
            </span>
          </div>
        </div>
      </div>

      <section className='mt-5'>
        <Description dataDescription={data.description || ""} />
        <InlineTabs />
      </section>
    </div>
  );
}
