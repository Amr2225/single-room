import { getSessionToken } from "@/lib/get-session";
import { IUser } from "@repo/shared-types";
import { useCallback, useEffect, useState } from "react";

export default function useAuth() {
  const [user, setUser] = useState<IUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const validateSession = useCallback(async () => {
    setIsLoading(true);
    const userData = await getSessionToken();
    if (userData) {
      setUser(userData as unknown as IUser);
      setIsAuthenticated(true);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    validateSession();
  }, [validateSession]);

  return {
    user,
    isAuthenticated,
    isLoading,
    validateSession,
  };
}
