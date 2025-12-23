"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "../lib/get-query-client";
import { Toaster } from "sonner";
import AuthProvider from "@/context/auth/authProvider";
import ThemeProvider from "@/context/theme/themeProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Toaster position='bottom-right' richColors />
          {children}
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
