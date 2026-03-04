"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const reservationSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  phone: z.string().min(8, "Enter a valid phone number."),
  date: z.string().min(1, "Choose a date."),
  time: z.string().min(1, "Choose a time."),
  guests: z.coerce.number().min(1, "At least 1 guest.").max(20, "For larger groups, contact the team."),
  notes: z.string().optional()
});

type ReservationValues = z.infer<typeof reservationSchema>;

export function ReservationForm() {
  const [result, setResult] = useState("");
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema)
  });

  const onSubmit = handleSubmit((values) => {
    setResult("");

    startTransition(async () => {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const data = (await response.json()) as { success: boolean; message: string };
      setResult(data.message);
      reset();
    });
  });

  return (
    <form className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel" onSubmit={onSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="reservation-name">Name</Label>
          <Input id="reservation-name" {...register("name")} />
          {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="reservation-phone">Phone</Label>
          <Input id="reservation-phone" {...register("phone")} />
          {errors.phone ? <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="reservation-date">Date</Label>
          <Input id="reservation-date" type="date" {...register("date")} />
          {errors.date ? <p className="mt-2 text-sm text-red-600">{errors.date.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="reservation-time">Time</Label>
          <Input id="reservation-time" type="time" {...register("time")} />
          {errors.time ? <p className="mt-2 text-sm text-red-600">{errors.time.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="reservation-guests">Guests</Label>
          <Input id="reservation-guests" min={1} type="number" {...register("guests")} />
          {errors.guests ? <p className="mt-2 text-sm text-red-600">{errors.guests.message}</p> : null}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="reservation-notes">Notes</Label>
          <Textarea id="reservation-notes" placeholder="Table preference, celebration, or accessibility request" {...register("notes")} />
        </div>
      </div>
      {result ? <p className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm text-foreground">{result}</p> : null}
      <Button className="mt-6 w-full" disabled={isPending} type="submit">
        {isPending ? "Sending Reservation..." : "Reserve a Table"}
      </Button>
    </form>
  );
}
