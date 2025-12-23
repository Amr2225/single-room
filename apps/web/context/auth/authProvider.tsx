import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import { auth } from "@/apiService/auth";
import { ISignInDto, SignInResponseDTO } from "@repo/shared-types";
import { useMutation } from "@tanstack/react-query";
import { getUserLocalstorage, setUserLocalstorage } from "@/lib/set-user-localstorage";
import { toast } from "sonner";
import { redirect } from "next/navigation";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SignInResponseDTO | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { mutate: login, isPending } = useMutation({
    mutationFn: async (data: ISignInDto) => {
      return await auth.signIn(data.email, data.password);
    },
    onSuccess: (data) => {
      toast.success("Login successful");
      setUser(data);
      setUserLocalstorage(data);
      setIsAuthenticated(true);
      setIsLoading(false);
      redirect("/dashboard");
    },
    onError: (error) => {
      toast.error(error.message || "An error occurred while logging in");
      setIsLoading(false);
    },
  });

  useEffect(() => {
    const user = getUserLocalstorage();
    if (user) setUser(user);
    else setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    if (isPending) setIsLoading(true);
    else setIsLoading(false);
  }, [isPending]);

  useEffect(() => {
    if (user) setIsAuthenticated(true);
    else setIsAuthenticated(false);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout: () => {} }}>
      {children}
    </AuthContext.Provider>
  );
}
