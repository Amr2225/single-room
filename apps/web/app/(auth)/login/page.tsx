"use client";
// Form
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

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
                    autoFocus
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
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
      </CardFooter>
    </Card>
  );
}
