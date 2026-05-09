// M tricolor stripe — the signature accent
// Light blue → dark blue → red, never used as a button fill

import { cn } from "@/lib/cn";

interface MStripeProps {
  className?: string;
  height?: number;
}

export const MStripe = ({ className, height = 4 }: MStripeProps) => (
  <div className={cn("m-stripe", className)} style={{ height }}>
    <span />
    <span />
    <span />
  </div>
);
