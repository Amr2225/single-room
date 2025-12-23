"use client";
import { Unauthorized } from "@/components/unauthorized";
import { useCanView } from "@/hooks/useCanView";

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  const canView = useCanView("/dashboard/reviews");
  if (!canView) return <Unauthorized />;

  return <>{children}</>;
}
