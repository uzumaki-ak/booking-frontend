// Booking form — RHF + Zod, idempotency UUID held in a ref so retries reuse it
// On 409 the parent handles the toast + navigate; this component owns submission state only

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createBooking } from "@/api/bookings";
import type { Expert } from "@/types";

const schema = z.object({
  name: z.string().trim().min(2, "Min 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s\-()]{7,20}$/, "Invalid phone number"),
  notes: z.string().max(500).optional(),
});

export type BookingFormValues = z.infer<typeof schema>;

interface BookingFormProps {
  expert: Expert;
  date: string;
  timeSlot: string;
  onSuccess: (bookingId: string) => void;
}

export const BookingForm = ({ expert, date, timeSlot, onSuccess }: BookingFormProps) => {
  const navigate = useNavigate();
  const qc = useQueryClient();
  // Generate ONCE on mount; same UUID is reused on every retry (idempotency contract)
  const idempotencyKey = useRef(crypto.randomUUID());

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: localStorage.getItem("bookr:lastEmail") ?? "",
      phone: "",
      notes: "",
    },
  });

  // Persist email so the My-Bookings page can pre-fill it later
  useEffect(() => {
    setValue("email", localStorage.getItem("bookr:lastEmail") ?? "");
  }, [setValue]);

  const mutation = useMutation({
    mutationFn: (values: BookingFormValues) =>
      createBooking({
        expertId: expert._id,
        idempotencyKey: idempotencyKey.current,
        ...values,
        date,
        timeSlot,
      }),
    onSuccess: (booking) => {
      localStorage.setItem("bookr:lastEmail", booking.email);
      qc.invalidateQueries({ queryKey: ["expert", expert._id] });
      qc.invalidateQueries({ queryKey: ["bookings", booking.email] });
      toast.success("BOOKING CONFIRMED", {
        description: `Session with ${expert.name} on ${date} at ${timeSlot} UTC`,
      });
      onSuccess(booking._id);
    },
    onError: (err: Error) => {
      const message = err.message || "Booking failed";
      const isConflict = /unavailable|already booked|conflict|duplicate/i.test(message);
      toast.error(isConflict ? "THIS SLOT WAS JUST BOOKED" : "BOOKING FAILED", {
        description: isConflict ? "Please pick another time." : message,
      });
      if (isConflict) {
        // Navigate back to detail — the socket already updated the cache for the user who won
        setTimeout(() => navigate(`/experts/${expert._id}`), 600);
      }
    },
  });

  const onSubmit = handleSubmit((values) => {
    mutation.mutate(values);
  });

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <Input
        label="Full Name"
        placeholder="Your full name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Phone"
        type="tel"
        placeholder="+91 98765 43210"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Textarea
        label="Notes (optional)"
        placeholder="Anything you'd like the expert to know in advance"
        error={errors.notes?.message}
        {...register("notes")}
      />

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="primary" size="lg" loading={mutation.isPending}>
          Confirm Booking
        </Button>
        <Button
          type="button"
          variant="hairline"
          size="lg"
          onClick={() => navigate(`/experts/${expert._id}`)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};
