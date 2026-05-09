// Footer — 4 columns, M-stripe top edge, dense industrial signature

import { MStripe } from "@/components/ui/MStripe";

export const Footer = () => {
  return (
    <footer className="mt-32 bg-[var(--color-canvas)]">
      <MStripe />
      <div className="grid grid-cols-1 gap-12 border-b border-[var(--color-hairline)] px-6 py-16 md:grid-cols-4 md:px-12">
        <div>
          <p className="label-uppercase mb-4 text-[var(--color-muted)]">Bookr</p>
          <p className="display-md text-white">
            BOOK
            <br />
            THE PEOPLE
            <br />
            WHO BUILT IT.
          </p>
        </div>
        <div>
          <p className="label-uppercase mb-4 text-[var(--color-muted)]">Browse</p>
          <ul className="space-y-2 body-light">
            <li>Tech</li>
            <li>Finance</li>
            <li>Health</li>
            <li>Legal</li>
            <li>Marketing</li>
          </ul>
        </div>
        <div>
          <p className="label-uppercase mb-4 text-[var(--color-muted)]">Account</p>
          <ul className="space-y-2 body-light">
            <li>My Bookings</li>
            <li>Support</li>
            <li>Become an Expert</li>
          </ul>
        </div>
        <div>
          <p className="label-uppercase mb-4 text-[var(--color-muted)]">Status</p>
          <ul className="space-y-2 body-light">
            <li>Real-time slots: live</li>
            <li>Bookings: open</li>
            <li>v1.0</li>
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-between px-6 py-6 md:px-12">
        <p className="label-uppercase text-[11px] text-[var(--color-muted)]">
          © {new Date().getFullYear()} Bookr — All rights reserved
        </p>
        <p className="label-uppercase text-[11px] text-[var(--color-muted)]">UTC · Industrial Edition</p>
      </div>
    </footer>
  );
};
