// HomePage — hero band + sticky filter bar + 3-up expert grid + pagination
// Driven by React Query; debounced search keeps the API quiet

import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { listExperts } from "@/api/experts";
import { ExpertCard } from "@/components/booking/ExpertCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { MStripe } from "@/components/ui/MStripe";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/animation/SplitText";
import { FadeLine } from "@/components/animation/FadeLine";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { useDebounced } from "@/hooks/useDebounced";
import type { ExpertCategory } from "@/types";

const CATEGORIES: (ExpertCategory | "All")[] = [
  "All",
  "Tech",
  "Finance",
  "Health",
  "Legal",
  "Marketing",
  "Other",
];

export const HomePage = () => {
  const ref = useGsapReveal();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounced(search, 300);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["experts", { page, category, search: debouncedSearch }],
    queryFn: () =>
      listExperts({
        page,
        limit: 9,
        category: category === "All" ? undefined : category,
        search: debouncedSearch || undefined,
      }),
    placeholderData: keepPreviousData,
  });

  return (
    <div ref={ref} className="relative min-h-screen">
      {/* HERO */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-[var(--color-canvas)]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 20% 70%, rgba(255,255,255,0.06), transparent 50%), radial-gradient(circle at 80% 20%, rgba(28,105,212,0.08), transparent 60%)",
          }}
        />
        <div className="relative w-full px-6 py-24 md:px-12 md:py-32">
          <FadeLine className="label-uppercase mb-8 text-[var(--color-muted)]">
            № 001 — Expert sessions, on demand
          </FadeLine>
          <SplitText
            text="Book the people who built it."
            as="h1"
            className="display-2xl text-white"
          />
          <FadeLine className="mt-10 max-w-2xl body-strong text-[var(--color-body)]">
            Verified industry operators across Tech, Finance, Health, Legal, Marketing.
            Real-time slots. No noise. UTC, end-to-end.
          </FadeLine>
          <FadeLine className="mt-10 flex items-center gap-4">
            <span className="label-uppercase text-[10px] text-[var(--color-muted)]">
              Scroll to browse
            </span>
            <span className="h-px w-16 bg-[var(--color-hairline)]" />
            <span className="label-uppercase text-[10px] text-[var(--color-muted)]">
              {data?.pagination.total ?? "—"} experts available
            </span>
          </FadeLine>
        </div>
        <MStripe className="absolute bottom-0 left-0 right-0" />
      </section>

      {/* FILTER BAR */}
      <section className="sticky top-16 z-40 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]/95 backdrop-blur-md">
        <div className="grid gap-6 px-6 py-6 md:grid-cols-[1fr_auto] md:items-center md:px-12">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search experts by name"
              className="h-12 w-full border border-[var(--color-hairline)] bg-transparent pl-11 pr-4 text-[15px] font-light text-white placeholder:text-[var(--color-muted)] focus:border-white focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
                className={`label-uppercase relative whitespace-nowrap py-2 transition-colors ${
                  category === c ? "text-white" : "text-[var(--color-muted)] hover:text-white"
                }`}
              >
                {c}
                {category === c && (
                  <span className="absolute -bottom-[7px] left-0 h-[2px] w-full bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mb-12 flex items-baseline justify-between">
          <div>
            <p className="label-uppercase text-[var(--color-muted)]">№ 002</p>
            <h2 className="display-lg mt-2 text-white">The Roster</h2>
          </div>
          {isFetching && !isLoading && (
            <span className="label-uppercase text-[11px] text-[var(--color-muted)]">
              Refreshing...
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border border-[var(--color-hairline)]">
                <Skeleton className="aspect-[16/10] w-full" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (data?.data?.length ?? 0) === 0 ? (
          <div className="flex flex-col items-center justify-center border border-[var(--color-hairline)] py-32">
            <p className="display-md text-white">No experts found</p>
            <p className="mt-4 body-light max-w-md text-center text-[var(--color-muted)]">
              Try removing filters or adjusting your search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data?.data.map((expert, i) => (
              <ExpertCard key={expert._id} expert={expert} index={(page - 1) * 9 + i} />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {data && data.pagination.totalPages > 1 && (
          <div className="mt-16 flex items-center justify-between border-t border-[var(--color-hairline)] pt-8">
            <Button
              variant="hairline"
              size="md"
              disabled={!data.pagination.hasPrev}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            <p className="label-uppercase text-[var(--color-muted)]">
              Page {data.pagination.page} / {data.pagination.totalPages}
            </p>
            <Button
              variant="hairline"
              size="md"
              disabled={!data.pagination.hasNext}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};
