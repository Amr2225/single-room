"use client";

import { ShieldX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Unauthorized() {
  return (
    <div className='flex min-h-[60vh] items-center justify-center p-4'>
      <Card className='w-full max-w-md'>
        <CardHeader className='text-center'>
          <div className='mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10'>
            <ShieldX className='size-8 text-destructive' />
          </div>
          <CardTitle className='text-2xl'>Access Denied</CardTitle>
          <CardDescription>
            You don't have permission to access this page. Please contact your administrator if you
            believe this is an error.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='text-center text-sm text-muted-foreground'>
            If you need access to this resource, please reach out to your system administrator.
          </div>
        </CardContent>
        <CardFooter className='justify-center'>
          <Button asChild variant='outline'>
            <Link href='/dashboard'>Go to Dashboard</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
