"use client";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IDecision } from "@repo/shared-types";
import { useQuery } from "@tanstack/react-query";
import { getDecisions } from "@/apiService/decisions";
import { Button } from "@/components/ui/button";
import { Check, X, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

import moment from "moment";
import AddDecision from "./_components/add-decision";
import { useDepartmentsStore } from "@/store/departments";

const getStatusColor = (status: string) => {
  switch (status) {
    case "Approved":
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    case "Rejected":
      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
    case "Pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "Cancelled":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
  }
};

export default function MyDecisionsPage() {
  const columns: ColumnDef<IDecision>[] = [
    {
      header: "Initiator",
      accessorKey: "initiator_name",
      cell: ({ row }) => (
        <div className='font-medium capitalize'>{row.getValue("initiator_name")}</div>
      ),
    },
    {
      header: "Reviewer",
      accessorKey: "reviewer_name",
      cell: ({ row }) => (
        <div className='font-medium capitalize'>
          {row.getValue("reviewer_name") === "null null"
            ? "Not Assigned"
            : row.getValue("reviewer_name")}
        </div>
      ),
    },
    {
      header: "Decision",
      accessorKey: "decision",
      cell: ({ row }) => (
        <div className='max-w-[300px] truncate' title={row.getValue("decision")}>
          {row.getValue("decision")}
        </div>
      ),
    },
    {
      header: "Created At",
      accessorKey: "created_at",
      cell: ({ row }) => (
        <div className='text-muted-foreground'>
          {moment(row.getValue("created_at")).format("DD/MM/YYYY HH:mm")}
        </div>
      ),
    },
    {
      header: "Updated At",
      accessorKey: "updated_at",
      cell: ({ row }) => (
        <div className='text-muted-foreground'>{moment(row.getValue("updated_at")).fromNow()}</div>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
              getStatusColor(status)
            )}
          >
            {status}
          </span>
        );
      },
    },
    {
      header: () => <div className='text-center'>Is Final</div>,
      accessorKey: "is_final",
      cell: ({ row }) => {
        const isFinal = row.getValue("is_final") as boolean;
        return (
          <div className='flex items-center justify-center'>
            {isFinal ? (
              <Check className='size-5 text-green-600 dark:text-green-400 text-center' />
            ) : (
              <X className='size-5 text-red-600 dark:text-red-400 text-center' />
            )}
          </div>
        );
      },
    },
    {
      header: "Action",
      id: "action",
      cell: ({ row }) => {
        const decision = row.original;
        return (
          <Button asChild variant='outline' size='sm'>
            <Link href={`/dashboard/my-decisions/${decision.id}`}>View</Link>
          </Button>
        );
      },
    },
  ];

  const { selectedDepartment } = useDepartmentsStore();

  const { data, isPending, isError } = useQuery({
    queryKey: ["decisions", selectedDepartment?.id],
    queryFn: () => getDecisions(selectedDepartment?.id ?? ""),
    throwOnError: false,
  });

  const table = useReactTable({
    data: data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isPending) {
    return (
      <div className='space-y-4'>
        <div>
          <Skeleton className='h-9 w-48 mb-2' />
          <Skeleton className='h-5 w-64' />
        </div>
        <div className='rounded-lg border bg-card shadow-sm'>
          <div className='p-4 space-y-4'>
            <div className='space-y-2'>
              <Skeleton className='h-10 w-full' />
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className='h-16 w-full' />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className='space-y-4'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>My Decisions</h1>
          <p className='text-muted-foreground'>View and manage your decisions</p>
        </div>
        <div className='rounded-lg border bg-card shadow-sm p-8'>
          <div className='flex flex-col items-center justify-center text-center space-y-4'>
            <div className='flex size-12 items-center justify-center rounded-full bg-destructive/10'>
              <AlertCircle className='size-6 text-destructive' />
            </div>
            <div>
              <h3 className='text-lg font-semibold'>Failed to load decisions</h3>
              <p className='text-sm text-muted-foreground mt-1'>
                There was an error loading your decisions. Please try again later.
              </p>
            </div>
            <Button variant='outline' onClick={() => window.location.reload()} className='mt-2'>
              <Loader2 className='mr-2 size-4' />
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='mt-5'>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold tracking-tight'>My Decisions</h1>
            <p className='text-muted-foreground'>View and manage your decisions</p>
          </div>

          <AddDecision />
        </div>
        <div className='rounded-lg border bg-card shadow-sm'>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className='font-semibold'>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className='py-4'>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className='h-24 text-center'>
                    <div className='flex flex-col items-center justify-center text-muted-foreground'>
                      <p className='text-sm font-medium'>No decisions found</p>
                      <p className='text-xs'>Get started by creating your first decision</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
