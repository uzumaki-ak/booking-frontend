// Expert detail hero — full-bleed 90vh photo, masked name reveal, M-stripe baseline

import { motion } from "motion/react";
import type { Expert } from "@/types";
import { SplitText } from "@/components/animation/SplitText";
import { MStripe } from "@/components/ui/MStripe";

export const ExpertHero = ({ expert }: { expert: Expert }) => {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-[var(--color-canvas)]">
      {expert.avatar && (
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={expert.avatar}
            alt={expert.name}
            className="h-full w-full object-cover opacity-70"
          />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:px-12 md:pb-20">
        <div className="max-w-6xl">
          <p className="label-uppercase mb-6 text-[var(--color-body)]">
            № {expert.category} · {expert.experience} years experience
          </p>
          <SplitText text={expert.name} as="h1" className="display-2xl text-white" />
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 body-strong text-white">
            <span className="tabular-nums">★ {expert.rating.toFixed(1)} / 5.0</span>
            <span className="h-4 w-px bg-[var(--color-hairline)]" />
            <span className="label-uppercase">{expert.category} Expert</span>
            <span className="h-4 w-px bg-[var(--color-hairline)]" />
            <span className="label-uppercase">{expert.availableSlots.filter((s) => !s.isBooked).length} slots open</span>
          </div>
        </div>
      </div>

      <MStripe className="absolute bottom-0 left-0 right-0" />
    </section>
  );
};
