// Router — uses createBrowserRouter so loaders / future suspense boundaries can be added cleanly

import { createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { HomePage } from "@/pages/HomePage";
import { ExpertDetailPage } from "@/pages/ExpertDetailPage";
import { BookingPage } from "@/pages/BookingPage";
import { MyBookingsPage } from "@/pages/MyBookingsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/experts/:id", element: <ExpertDetailPage /> },
      { path: "/experts/:id/book", element: <BookingPage /> },
      { path: "/my-bookings", element: <MyBookingsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
