// Slot picker — horizontal day tabs, 8-slot grid per day, live updates via Socket.io
// When the live cache flips a slot to booked we re-render with a brief M-red border flash

import { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import type { ISlot } from "@/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { cn } from "@/lib/cn";

interface SlotGridProps {
  expertId: string;
  slots: ISlot[];
}

const formatDayLabel = (yyyyMMdd: string): { day: string; date: string; full: string } => {
  // YYYY-MM-DD UTC; use UTC parts to avoid timezone drift
  const [y, m, d] = yyyyMMdd.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const day = date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
  const dnum = date.toLocaleDateString("en-US", { day: "2-digit", timeZone: "UTC" });
  const full = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  return { day: day.toUpperCase(), date: dnum, full };
};

export const SlotGrid = ({ expertId, slots }: SlotGridProps) => {
  const navigate = useNavigate();

  // Group slots by date
  const byDate = useMemo(() => {
    const map = new Map<string, ISlot[]>();
    for (const slot of slots) {
      if (!map.has(slot.date)) map.set(slot.date, []);
      map.get(slot.date)!.push(slot);
    }
    // Sort each day's slots by time
    for (const dayList of map.values()) {
      dayList.sort((a, b) => a.time.localeCompare(b.time));
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [slots]);

  const [active, setActive] = useState(byDate[0]?.[0] ?? "");

  useEffect(() => {
    if (!active && byDate.length > 0) {
      setActive(byDate[0][0]);
    }
  }, [byDate, active]);

  const handleSelect = (slot: ISlot) => {
    if (slot.isBooked) return;
    navigate(`/experts/${expertId}/book?date=${slot.date}&slot=${slot.time}`);
  };

  if (byDate.length === 0) {
    return (
      <div className="border border-[var(--color-hairline)] p-12 text-center">
        <p className="label-uppercase text-[var(--color-muted)]">No availability published</p>
      </div>
    );
  }

  return (
    <Tabs value={active} onValueChange={setActive}>
      <TabsList className="overflow-x-auto">
        {byDate.map(([date]) => {
          const { day, date: d } = formatDayLabel(date);
          return (
            <TabsTrigger key={date} value={date} className="flex flex-col items-start gap-1 py-3">
              <span className="text-[10px]">{day}</span>
              <span className="text-[20px] font-bold text-white">{d}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      {byDate.map(([date, dayList]) => (
        <TabsContent key={date} value={date} className="mt-10">
          <p className="label-uppercase mb-6 text-[var(--color-muted)]">
            {formatDayLabel(date).full} · UTC
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {dayList.map((slot) => (
                <SlotTile
                  key={`${slot.date}-${slot.time}`}
                  slot={slot}
                  onSelect={() => handleSelect(slot)}
                />
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

const SlotTile = ({ slot, onSelect }: { slot: ISlot; onSelect: () => void }) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const wasBooked = useRef(slot.isBooked);

  // Brief M-red border flash on booked-transition (live update from socket)
  useEffect(() => {
    if (!ref.current) return;
    if (!wasBooked.current && slot.isBooked) {
      const el = ref.current;
      gsap.fromTo(
        el,
        { borderColor: "#e22718", boxShadow: "0 0 0 1px #e22718 inset" },
        {
          borderColor: "#3c3c3c",
          boxShadow: "0 0 0 0px transparent inset",
          duration: 0.9,
          ease: "expo.out",
        }
      );
    }
    wasBooked.current = slot.isBooked;
  }, [slot.isBooked]);

  return (
    <motion.button
      ref={ref}
      layout
      onClick={onSelect}
      disabled={slot.isBooked}
      transition={{ layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
      className={cn(
        "group relative h-20 border text-left transition-colors duration-200",
        slot.isBooked
          ? "cursor-not-allowed border-[var(--color-hairline-strong)] bg-[var(--color-surface-elevated)]"
          : "border-[var(--color-hairline)] bg-transparent hover:border-white"
      )}
    >
      <div className="flex h-full flex-col justify-between p-3">
        <span className="label-uppercase text-[10px] text-[var(--color-muted)]">
          {slot.isBooked ? "Booked" : "Open"}
        </span>
        <span
          className={cn(
            "display-sm tabular-nums",
            slot.isBooked ? "text-[var(--color-muted)] line-through" : "text-white"
          )}
        >
          {slot.time}
        </span>
      </div>
      {!slot.isBooked && (
        <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
      )}
    </motion.button>
  );
};
