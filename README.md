# Expert Booking — Web App

BMW M industrial-editorial frontend for the expert session booking platform.
React 19 · Vite 6 · Tailwind v4 · TanStack Query · GSAP · Motion · Socket.io.

## Stack

| Layer | Tech |
|---|---|
| UI | React 19 + Vite 6 |
| Styling | Tailwind v4 (CSS variable theme via `@theme`) |
| Server state | TanStack Query 5 |
| Forms | react-hook-form + Zod |
| Routing | React Router 7 (`createBrowserRouter`) |
| Animation | GSAP 3 + ScrollTrigger + `motion` (Framer) + Lenis smooth scroll |
| Realtime | socket.io-client 4 |
| Toasts | sonner |
| Primitives | Radix UI Tabs/Dialog |

## Setup

### 1. Install deps

```bash
cd C:\Users\asnoi\Downloads\expert-booking-frontend
npm install
```

> First install can take ~2-4 min on a clean machine.

### 2. Confirm backend is running

The backend lives at `..\expert-booking-backend`. From that folder:

```bash
npm run dev
```

It listens on `http://localhost:5000` by default. Confirm via `http://localhost:5000/health`.

### 3. Verify CORS

In the backend `.env` make sure `ALLOWED_ORIGINS` includes the frontend port:

```env
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

(The frontend runs on port 3000 by Vite config, but Vite may pick another if 3000 is taken — check the dev-server log.)

### 4. Seed experts (one-time)

```bash
cd ..\expert-booking-backend
npm run seed
```

### 5. Start the frontend

```bash
cd ..\expert-booking-frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check + production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run type-check` | `tsc --noEmit` |

## Environment

`.env` (already created):

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```

## Folder map

```
src/
  api/           Axios client + endpoint functions (experts, bookings)
  components/
    ui/          Button, Input, Skeleton, MStripe, Tabs
    animation/   SplitText, FadeLine, PageTransition (iris)
    layout/      Nav, Footer, SmoothScroll
    booking/     ExpertCard, ExpertHero, SlotGrid, BookingForm, BookingStatusBadge
  hooks/         useSocket, useExpertSlots (live cache patch), useDebounced, useGsapReveal
  lib/           cn, env, queryClient, socket, tokens
  pages/         Home, ExpertDetail, Booking, MyBookings, NotFound
  styles/        globals.css (Tailwind v4 + design tokens)
  types/         Mirror of backend types
  App.tsx        Shell (providers, layout, transition overlay, toaster)
  router.tsx     createBrowserRouter
  main.tsx       Entry
```

## Key flows

### Listing
`/` → `useQuery(["experts", { page, category, search }])` → `ExpertCard` grid with masked text reveal in the hero.

### Real-time slot updates
`useExpertSlots(id)` joins room `expert:{id}`, listens for `slot:booked`, **patches the cache directly** (no refetch). The matching `SlotTile` flashes a brief M-red border and transitions to a booked state via Framer layout animation.

### Booking with idempotency
`crypto.randomUUID()` is generated once on `BookingForm` mount and held in a ref — same UUID is reused on every submission attempt so backend retries return the same booking instead of creating duplicates.

### 409 conflict UX
If another user wins the race mid-form-submit, the toast says "THIS SLOT WAS JUST BOOKED" and the user is bounced back to the detail page — where the cache has already updated via socket.

## BMW M Design System

- Pure black canvas (`#000`), white type only
- Inter (loaded from Google Fonts) as a stand-in for BMW Type Next Latin
- 0px border radius everywhere except circular icon affordances
- M tricolor `#0066b1 → #1c69d4 → #e22718` only as 4px stripes — never as button fills
- 1px hairline borders (`#3c3c3c`) for cards and dividers
- 96px between major sections
- UPPERCASE display headlines (weight 700-800), light body (300)

## What's intentionally out of scope

Auth, payment, admin dashboard, multi-language, light mode.

## Troubleshooting

| Issue | Fix |
|---|---|
| CORS error in console | Add the Vite port to `ALLOWED_ORIGINS` in backend `.env` and restart |
| Socket disconnects on reload | Normal in HMR; reconnect logic re-emits `join:expert` automatically |
| `MONGODB_URI is not defined` (backend) | Backend transactions need a replica set — use MongoDB Atlas free tier (M0) |
| Empty experts list | Run `npm run seed` in the backend folder |
| `crypto.randomUUID is not a function` | Browser must be on https or localhost — `crypto` is locked on insecure origins |
