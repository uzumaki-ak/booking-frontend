// Expert detail — hero, bio, slot picker (live updated via socket)

import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useExpertSlots } from "@/hooks/useExpertSlots";
import { ExpertHero } from "@/components/booking/ExpertHero";
import { SlotGrid } from "@/components/booking/SlotGrid";
import { Skeleton } from "@/components/ui/Skeleton";
import { MStripe } from "@/components/ui/MStripe";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { FadeLine } from "@/components/animation/FadeLine";

export const ExpertDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const ref = useGsapReveal();
  const { data, isLoading, isError, error } = useExpertSlots(id);

  if (isLoading) {
    return (
      <div className="px-6 py-16 md:px-12">
        <Skeleton className="h-[60vh] w-full" />
        <div className="mt-12 space-y-4">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-2/3" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <p className="label-uppercase mb-4 text-[var(--color-muted)]">Error</p>
        <h1 className="display-lg text-white">{error?.message ?? "Expert not found"}</h1>
        <Link to="/" className="mt-8 label-uppercase text-white underline-offset-4 hover:underline">
          ← Back to all experts
        </Link>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <ExpertHero expert={data} />

      {/* BIO */}
      <section className="px-6 py-24 md:px-12">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="label-uppercase text-[var(--color-muted)]">№ 003 — Profile</p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 label-uppercase text-[12px] text-white hover:text-[var(--color-body)]"
            >
              <ArrowLeft className="h-3 w-3" />
              All Experts
            </Link>
          </div>
          <div>
            {data.bio && (
              <FadeLine>
                <p className="body-strong max-w-2xl text-white">{data.bio}</p>
              </FadeLine>
            )}
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[var(--color-hairline)] pt-8 md:grid-cols-3">
              <Stat label="Category" value={data.category} />
              <Stat label="Experience" value={`${data.experience} yrs`} />
              <Stat label="Rating" value={data.rating.toFixed(1)} />
              <Stat
                label="Open slots"
                value={String(data.availableSlots.filter((s) => !s.isBooked).length)}
              />
              <Stat label="Total slots" value={String(data.availableSlots.length)} />
            </div>
          </div>
        </div>
      </section>

      <MStripe />

      {/* SLOTS */}
      <section className="px-6 py-24 md:px-12">
        <div className="mb-12">
          <p className="label-uppercase text-[var(--color-muted)]">№ 004 — Availability</p>
          <h2 className="display-lg mt-2 text-white">Book a session</h2>
          <p className="mt-4 max-w-xl body-light">
            All times shown in UTC. Slots update in real time — if another user books a slot it
            disappears here instantly.
          </p>
        </div>
        <SlotGrid expertId={data._id} slots={data.availableSlots} />
      </section>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="label-uppercase text-[10px] text-[var(--color-muted)]">{label}</p>
    <p className="mt-2 display-sm text-white">{value}</p>
  </div>
);
