import type { ReactNode } from "react";

/** 1200px content width with 16px side gutters. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[calc(var(--container-site)+32px)] px-4 ${className}`}>{children}</div>;
}
