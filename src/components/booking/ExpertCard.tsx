// Expert card — 16:9 photo + uppercase name + rating row + hover M-stripe at the bottom
// On hover the tricolor stripe slides in from the left as a 4px accent — never a full fill

import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { MStripe } from "@/components/ui/MStripe";
import type { ExpertListItem } from "@/types";

interface ExpertCardProps {
  expert: ExpertListItem;
  index: number;
}

export const ExpertCard = ({ expert, index }: ExpertCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 9) * 0.06 }}
      className="group relative"
    >
      <Link to={`/experts/${expert._id}`} className="block">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-surface-soft)]">
          {expert.avatar ? (
            <img
              src={expert.avatar}
              alt={expert.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[var(--color-surface-card)] label-uppercase text-[var(--color-muted)]">
              No photo
            </div>
          )}
          {/* Index in the corner — editorial signature */}
          <div className="absolute left-4 top-4 label-uppercase text-[10px] tracking-[2px] text-white/70">
            № {String(index + 1).padStart(2, "0")}
          </div>
          {/* Black gradient bottom for legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
        </div>

        <div className="border-x border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] p-5">
          <p className="label-uppercase text-[var(--color-muted)]">{expert.category}</p>
          <h3 className="title-lg mt-2 text-white">{expert.name}</h3>
          <div className="mt-4 flex items-center justify-between text-[12px] text-[var(--color-body)]">
            <div className="flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-white stroke-white" />
              <span className="font-medium tabular-nums text-white">
                {expert.rating.toFixed(1)}
              </span>
            </div>
            <span className="label-uppercase text-[10px] text-[var(--color-muted)]">
              {expert.experience} YRS XP
            </span>
          </div>
        </div>

        {/* M-stripe hover accent — pure CSS, slides in from the left on group hover */}
        <div className="overflow-hidden">
          <MStripe className="origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </div>
      </Link>
    </motion.div>
  );
};
