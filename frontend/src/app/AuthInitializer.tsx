import { useEffect, type PropsWithChildren } from "react";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { restoreSession } from "@/features/auth/store/authSlice";

let initializationPromise: Promise<unknown> | null = null;

export function AuthInitializer({
  children,
}: PropsWithChildren) {
  const dispatch = useAppDispatch();

  const isInitialized = useAppSelector(
    (state) => state.auth.isInitialized
  );

  useEffect(() => {
    if (!initializationPromise) {
      initializationPromise = dispatch(restoreSession());
    }
  }, [dispatch]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-muted-foreground">
          Restoring your session...
        </div>
      </div>
    );
  }

  return children;
}