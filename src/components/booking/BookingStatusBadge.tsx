// Booking status badge — color-coded outline only, never a fill
// Pending = white outline · Confirmed = M-blue · Completed = muted

import type { BookingStatus } from "@/types";
import { cn } from "@/lib/cn";

const styles: Record<BookingStatus, string> = {
  pending: "border-white text-white",
  confirmed: "border-[var(--color-m-blue-light)] text-[var(--color-m-blue-light)]",
  completed: "border-[var(--color-muted)] text-[var(--color-muted)]",
};

export const BookingStatusBadge = ({ status }: { status: BookingStatus }) => (
  <span
    className={cn(
      "label-uppercase inline-flex items-center border px-3 py-1 text-[10px]",
      styles[status]
    )}
  >
    {status}
  </span>
);
