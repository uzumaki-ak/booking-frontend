// App shell — providers, layout, smooth scroll, page transition overlay

import { Outlet, ScrollRestoration } from "react-router-dom";
import { Toaster } from "sonner";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PageTransition } from "@/components/animation/PageTransition";

export const App = () => {
  return (
    <SmoothScroll>
      <PageTransition />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast:
              "border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-white !rounded-none",
            title: "label-uppercase text-[12px]",
            description: "text-[var(--color-body)] text-[13px] font-light",
          },
        }}
      />
    </SmoothScroll>
  );
};
