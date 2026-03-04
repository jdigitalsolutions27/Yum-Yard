"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const inquirySchema = z.object({
  name: z.string().min(2, "Enter your name."),
  phone: z.string().min(8, "Enter a valid phone number."),
  email: z.string().email("Enter a valid email."),
  message: z.string().min(10, "Tell us a bit more so the team can help.")
});

type InquiryValues = z.infer<typeof inquirySchema>;

export function InquiryForm() {
  const [result, setResult] = useState("");
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema)
  });

  const onSubmit = handleSubmit((values) => {
    setResult("");

    startTransition(async () => {
      const response = await fetch("/api/inquiries", {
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
          <Label htmlFor="inquiry-name">Name</Label>
          <Input id="inquiry-name" {...register("name")} />
          {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="inquiry-phone">Phone</Label>
          <Input id="inquiry-phone" {...register("phone")} />
          {errors.phone ? <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p> : null}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="inquiry-email">Email</Label>
          <Input id="inquiry-email" type="email" {...register("email")} />
          {errors.email ? <p className="mt-2 text-sm text-red-600">{errors.email.message}</p> : null}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="inquiry-message">Message</Label>
          <Textarea id="inquiry-message" placeholder="Tell us about your event, catering request, or question" {...register("message")} />
          {errors.message ? <p className="mt-2 text-sm text-red-600">{errors.message.message}</p> : null}
        </div>
      </div>
      {result ? <p className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm text-foreground">{result}</p> : null}
      <Button className="mt-6 w-full" disabled={isPending} type="submit">
        {isPending ? "Sending..." : "Send Inquiry"}
      </Button>
    </form>
  );
}
