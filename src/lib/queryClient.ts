import { QueryClient } from "@tanstack/react-query";

export const createQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Slot data goes stale fast — 30s keeps the UI fresh without spamming the API
        staleTime: 30_000,
        retry: 1,
        refetchOnWindowFocus: true,
      },
      mutations: {
        // Never auto-retry POST /bookings — the idempotency key handles client-side retries
        retry: 0,
      },
    },
  });
