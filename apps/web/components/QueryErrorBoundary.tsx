"use client";
import type { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { useQueryErrorResetBoundary } from "@tanstack/react-query";

type QueryErrorBoundaryProps = {
  children: ReactNode;
  fallback?: ({
    error,
    resetErrorBoundary,
  }: {
    error: any;
    resetErrorBoundary: () => void;
  }) => ReactNode;
};

export const QueryErrorBoundary = ({ children, fallback }: QueryErrorBoundaryProps) => {
  const { reset } = useQueryErrorResetBoundary();

  return (
    <ErrorBoundary
      onReset={reset}
      fallbackRender={({ resetErrorBoundary, error }) =>
        fallback ? fallback({ error, resetErrorBoundary }) : <div>Error</div>
      }
    >
      {children}
    </ErrorBoundary>
  );
};
