"use client";
import type { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { useQueryErrorResetBoundary } from "@tanstack/react-query";

type QueryErrorBoundaryProps = {
  children: ReactNode;
};

export const QueryErrorBoundary = ({ children }: QueryErrorBoundaryProps) => {
  const { reset } = useQueryErrorResetBoundary();

  return (
    <ErrorBoundary
      onReset={reset}
      fallbackRender={({ resetErrorBoundary, error }) => (
        <div>
          <h1>Oups</h1>
          There was an error!
          <div>
            {error.message}
            <button
              className='bg-red-500 text-white p-2 rounded-md'
              onClick={() => resetErrorBoundary()}
            >
              Try again
            </button>
          </div>
        </div>
      )}
    >
      {children}
    </ErrorBoundary>
  );
};
