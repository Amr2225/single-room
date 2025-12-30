"use client";
import { toast } from "sonner";
import React from "react";

export default function SessionStatus({
  sessionStatus,
}: {
  sessionStatus: "authenticated" | "expired" | null | undefined;
}) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  React.useEffect(() => {
    if (isMounted && sessionStatus === "expired") {
      toast.error("Session expired, please login again");
    }
  }, [isMounted, sessionStatus]);

  if (!isMounted) return null;

  return null;
}
