"use client";
import { Unauthorized } from "@/components/unauthorized";
import { useCanView } from "@/hooks/useCanView";

export default function MyDecisionsGuard({
  children,
  path,
}: {
  children: React.ReactNode;
  path: string;
}) {
  const canView = useCanView(path);
  if (!canView) return <Unauthorized />;

  return <>{children}</>;
}
