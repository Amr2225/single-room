"use client";
// Form
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";

// Components
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/spinner";
import { Separator } from "@/components/ui/separator";

// DTOs
import type { ISignInDto } from "@repo/shared-types";
import { SignInSchema } from "@repo/shared-types";
import useLogin from "./_mutations/useLogin";

export default function LoginPage() {
  const { mutate: login, isPending } = useLogin();

  const form = useForm<ISignInDto>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: ISignInDto) {
    login(data);
  }
  return (
    <Card className='w-full sm:max-w-md'>
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form id='login-form' onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name='email'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='login-form-email'>Email</FieldLabel>
                  <Input
                    {...field}
                    id='login-form-email'
                    aria-invalid={fieldState.invalid}
                    placeholder='Enter your email'
                    autoComplete='off'
                    autoFocus
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name='password'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='login-form-password'>Password</FieldLabel>
                  <Input
                    {...field}
                    id='login-form-password'
                    aria-invalid={fieldState.invalid}
                    placeholder='Enter your password'
                    type='password'
                    autoComplete='off'
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className='flex flex-col gap-3'>
        <Field orientation='horizontal'>
          <Button
            type='submit'
            form='login-form'
            className='w-full cursor-pointer'
            disabled={isPending}
          >
            {isPending && <Spinner />}
            Login
          </Button>
        </Field>
        <div className='flex items-center gap-3 w-full'>
          <Separator className='flex-1' />
          <span className='text-xs text-muted-foreground'>or</span>
          <Separator className='flex-1' />
        </div>
        <Button asChild variant='outline' className='w-full cursor-pointer'>
          <Link href={`${process.env.NEXT_PUBLIC_URL}/api/v1/auth/google/login`}>
            <svg
              className='size-4'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                fill='#4285F4'
              />
              <path
                d='M12 23c2.97 0 5.46-.98 7.28-2.69l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                fill='#34A853'
              />
              <path
                d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                fill='#FBBC05'
              />
              <path
                d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                fill='#EA4335'
              />
            </svg>
            Login with Google
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
