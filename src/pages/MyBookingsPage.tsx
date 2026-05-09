// My Bookings — email lookup, persisted in localStorage so subsequent visits skip the prompt

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { listBookingsByEmail } from "@/api/bookings";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { BookingStatusBadge } from "@/components/booking/BookingStatusBadge";
import { Skeleton } from "@/components/ui/Skeleton";
import { MStripe } from "@/components/ui/MStripe";
import { FadeLine } from "@/components/animation/FadeLine";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export const MyBookingsPage = () => {
  const ref = useGsapReveal();
  const [email, setEmail] = useState<string>("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  // Pre-fill from localStorage so returning users land directly on their list
  useEffect(() => {
    const cached = localStorage.getItem("bookr:lastEmail");
    if (cached) {
      setEmail(cached);
      setSubmittedEmail(cached);
    }
  }, []);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["bookings", submittedEmail],
    queryFn: () => listBookingsByEmail(submittedEmail!),
    enabled: Boolean(submittedEmail),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return;
    localStorage.setItem("bookr:lastEmail", trimmed);
    setSubmittedEmail(trimmed);
  };

  return (
    <div ref={ref} className="min-h-screen px-6 py-16 md:px-12 md:py-24">
      <p className="label-uppercase text-[var(--color-muted)]">№ 006 — Account</p>
      <h1 className="display-xl mt-4 text-white">My Bookings.</h1>
      <FadeLine className="mt-6 max-w-xl body-light">
        We don't require sign-up. Enter the email you used at booking and we'll surface every
        session against it.
      </FadeLine>

      <MStripe className="my-12" />

      <form onSubmit={handleSubmit} className="grid max-w-2xl gap-4 sm:grid-cols-[1fr_auto]">
        <Input
          type="email"
          name="email"
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <div className="flex items-end">
          <Button type="submit" variant="primary" size="md" loading={isLoading}>
            <Mail className="h-4 w-4" />
            Load Bookings
          </Button>
        </div>
      </form>

      {submittedEmail && (
        <div className="mt-16">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full" />
              ))}
            </div>
          ) : isError ? (
            <div className="border border-[var(--color-m-red)] p-6">
              <p className="body-strong text-[var(--color-m-red)]">{error?.message}</p>
            </div>
          ) : (data?.length ?? 0) === 0 ? (
            <div className="flex flex-col items-center justify-center border border-[var(--color-hairline)] py-24">
              <p className="display-md text-white">No bookings yet</p>
              <p className="mt-4 max-w-md body-light text-center text-[var(--color-muted)]">
                Browse experts and book a session — they'll appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-0 border-t border-[var(--color-hairline)]">
              {data?.map((booking, i) => {
                const expertObj =
                  typeof booking.expertId === "object" ? booking.expertId : null;
                return (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: i * 0.06,
                    }}
                    className="grid gap-6 border-b border-[var(--color-hairline)] py-8 md:grid-cols-[2fr_1fr_1fr_auto] md:items-center"
                  >
                    <div>
                      <p className="label-uppercase text-[10px] text-[var(--color-muted)]">
                        {expertObj?.category ?? "Expert"}
                      </p>
                      <h3 className="title-lg mt-2 text-white">
                        {expertObj?.name ?? "Expert"}
                      </h3>
                      {booking.notes && (
                        <p className="mt-3 body-light text-[13px]">{booking.notes}</p>
                      )}
                    </div>
                    <div>
                      <p className="label-uppercase text-[10px] text-[var(--color-muted)]">
                        Schedule
                      </p>
                      <p className="title-md mt-2 text-white">
                        {booking.date}
                        <span className="ml-2 text-[var(--color-body)]">
                          · {booking.timeSlot} UTC
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="label-uppercase text-[10px] text-[var(--color-muted)]">
                        Booked
                      </p>
                      <p className="body-mono mt-2">
                        {new Date(booking.createdAt).toISOString().slice(0, 10)}
                      </p>
                    </div>
                    <BookingStatusBadge status={booking.status} />
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
