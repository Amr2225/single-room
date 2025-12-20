"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "./get-query-client";
import { Toaster } from "sonner";
import AuthProvider from "@/context/auth/authProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster position='bottom-right' richColors />
        {children}
      </AuthProvider>
    </QueryClientProvider>
  );
}
