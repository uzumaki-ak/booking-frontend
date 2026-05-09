// Top nav — 64px black bar with M tricolor accent strip and uppercase routes

import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { MStripe } from "@/components/ui/MStripe";

const links = [
  { to: "/", label: "Experts" },
  { to: "/my-bookings", label: "My Bookings" },
];

export const Nav = () => {
  return (
    <header className="sticky top-0 z-50 bg-[var(--color-canvas)]/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between border-b border-[var(--color-hairline)] px-6 md:px-12">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center bg-white text-black">
            <span className="text-[14px] font-extrabold tracking-tight">B</span>
          </div>
          <span className="label-uppercase text-[15px] tracking-[2px] text-white">BOOKR</span>
          <span className="hidden sm:block h-4 w-px bg-[var(--color-hairline)]" />
          <span className="hidden sm:block label-uppercase text-[10px] text-[var(--color-muted)]">
            Expert Sessions
          </span>
        </Link>

        <nav className="flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "label-uppercase relative py-2 text-[12px] transition-colors",
                  isActive ? "text-white" : "text-[var(--color-muted)] hover:text-white"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <span className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-white" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      <MStripe />
    </header>
  );
};
