// Single-line reveal helper — pairs with useGsapReveal which animates `.fade-line`

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const FadeLine = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("fade-line", className)} {...props}>
    {children}
  </div>
);
