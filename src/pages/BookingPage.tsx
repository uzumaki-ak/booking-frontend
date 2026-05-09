// Booking flow — summary card on the left, RHF form on the right
// Reads ?date=&slot= from the URL; if invalid we redirect back to the detail page

import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { useExpertSlots } from "@/hooks/useExpertSlots";
import { BookingForm } from "@/components/booking/BookingForm";
import { Button } from "@/components/ui/Button";
import { MStripe } from "@/components/ui/MStripe";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export const BookingPage = () => {
  const { id } = useParams<{ id: string }>();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const ref = useGsapReveal();
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const date = params.get("date") ?? "";
  const slot = params.get("slot") ?? "";

  const { data, isLoading } = useExpertSlots(id);

  // Validate that the slot still exists and is open before showing the form
  useEffect(() => {
    if (!data) return;
    const exists = data.availableSlots.find(
      (s) => s.date === date && s.time === slot && !s.isBooked
    );
    if (!exists) {
      navigate(`/experts/${data._id}`, { replace: true });
    }
  }, [data, date, slot, navigate]);

  if (isLoading || !data) {
    return (
      <div className="px-6 py-24 md:px-12">
        <Skeleton className="h-12 w-1/3" />
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="min-h-screen">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <p className="label-uppercase text-[var(--color-muted)]">№ 005 — Confirm Booking</p>
        <h1 className="display-xl mt-4 text-white">
          Confirm your booking.
        </h1>

        <MStripe className="my-12" />

        <AnimatePresence mode="wait">
          {confirmedId ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border border-[var(--color-hairline)] p-12"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-white text-black">
                  <Check className="h-6 w-6" strokeWidth={3} />
                </div>
                <div>
                  <p className="label-uppercase text-[var(--color-muted)]">Status</p>
                  <p className="display-md text-white">Booking Confirmed</p>
                </div>
              </div>
              <div className="mt-12 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="label-uppercase text-[var(--color-muted)]">Booking ID</p>
                  <p className="body-mono mt-2 text-white">{confirmedId}</p>
                </div>
                <div>
                  <p className="label-uppercase text-[var(--color-muted)]">Schedule</p>
                  <p className="title-md mt-2 text-white">
                    {date} · {slot} UTC
                  </p>
                </div>
              </div>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Link to="/my-bookings">
                  <Button variant="primary" size="lg">
                    View My Bookings
                  </Button>
                </Link>
                <Link to="/">
                  <Button variant="hairline" size="lg">
                    Browse Experts
                  </Button>
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-12 md:grid-cols-[1fr_1.5fr]"
            >
              {/* Summary */}
              <aside className="border border-[var(--color-hairline)] p-8">
                <p className="label-uppercase text-[var(--color-muted)]">Session</p>
                <h2 className="display-md mt-4 text-white">{data.name}</h2>
                <p className="label-uppercase mt-2 text-[10px] text-[var(--color-muted)]">
                  {data.category} · {data.experience} yrs xp
                </p>
                <div className="mt-10 space-y-6 border-t border-[var(--color-hairline)] pt-8">
                  <div>
                    <p className="label-uppercase text-[10px] text-[var(--color-muted)]">Date</p>
                    <p className="title-md mt-2 text-white">{date}</p>
                  </div>
                  <div>
                    <p className="label-uppercase text-[10px] text-[var(--color-muted)]">Time</p>
                    <p className="display-sm mt-2 text-white">{slot} UTC</p>
                  </div>
                  <div>
                    <p className="label-uppercase text-[10px] text-[var(--color-muted)]">Rating</p>
                    <p className="title-md mt-2 text-white">★ {data.rating.toFixed(1)} / 5.0</p>
                  </div>
                </div>
                <div className="mt-10 border border-[var(--color-hairline-strong)] bg-[var(--color-surface-soft)] p-4">
                  <p className="label-uppercase text-[10px] text-[var(--color-muted)]">Note</p>
                  <p className="mt-2 body-light text-[13px]">
                    Real-time hold begins after you submit. If another user books this slot first
                    we'll let you pick another instantly.
                  </p>
                </div>
              </aside>

              {/* Form */}
              <div>
                <BookingForm
                  expert={data}
                  date={date}
                  timeSlot={slot}
                  onSuccess={(bookingId) => setConfirmedId(bookingId)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};
