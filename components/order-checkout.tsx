"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useAppState } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/currency";

const orderSchema = z
  .object({
    orderType: z.enum(["delivery", "pickup"]),
    name: z.string().min(2, "Enter your full name."),
    phone: z.string().min(8, "Enter a valid phone number."),
    address: z.string().optional(),
    pickupTime: z.string().min(2, "Select a preferred time."),
    paymentMethod: z.string().min(1, "Choose a payment method."),
    notes: z.string().optional()
  })
  .superRefine((values, ctx) => {
    if (values.orderType === "delivery" && !values.address?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Delivery address is required for delivery orders.",
        path: ["address"]
      });
    }
  });

type OrderFormValues = z.infer<typeof orderSchema>;

export function OrderCheckout() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const router = useRouter();
  const { cart, cartTotal, clearCart, selectedBranchId } = useAppState();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      orderType: "delivery",
      paymentMethod: "Cash on Delivery",
      pickupTime: "ASAP"
    }
  });

  const orderType = watch("orderType");

  const onSubmit = handleSubmit((values) => {
    setError("");

    startTransition(async () => {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...values,
          branchId: selectedBranchId,
          cart,
          total: cartTotal
        })
      });

      if (!response.ok) {
        setError("We could not place your order. Please try again.");
        return;
      }

      const data = (await response.json()) as { success: boolean; id: string };
      clearCart();
      router.push(`/order/success?ref=${encodeURIComponent(data.id)}&type=${values.orderType}`);
    });
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <form className="rounded-[2rem] border border-border bg-white/80 p-6 shadow-panel" onSubmit={onSubmit}>
        <div className="mb-6 flex flex-wrap gap-3">
          {(["delivery", "pickup"] as const).map((type) => (
            <label
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                orderType === type ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/70"
              }`}
              key={type}
            >
              <input className="sr-only" type="radio" value={type} {...register("orderType")} />
              {type === "delivery" ? "Delivery" : "Pickup"}
            </label>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} />
            {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name.message}</p> : null}
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...register("phone")} />
            {errors.phone ? <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p> : null}
          </div>
          {orderType === "delivery" ? (
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" {...register("address")} className="min-h-[100px]" />
              {errors.address ? <p className="mt-2 text-sm text-red-600">{errors.address.message}</p> : null}
            </div>
          ) : null}
          <div>
            <Label htmlFor="pickupTime">{orderType === "delivery" ? "Delivery time" : "Pickup time"}</Label>
            <Input id="pickupTime" placeholder="ASAP or 6:30 PM" {...register("pickupTime")} />
            {errors.pickupTime ? <p className="mt-2 text-sm text-red-600">{errors.pickupTime.message}</p> : null}
          </div>
          <div>
            <Label htmlFor="paymentMethod">Payment Method</Label>
            <Input id="paymentMethod" placeholder="Cash on Delivery" {...register("paymentMethod")} />
            {errors.paymentMethod ? <p className="mt-2 text-sm text-red-600">{errors.paymentMethod.message}</p> : null}
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="notes">Order Notes</Label>
            <Textarea id="notes" placeholder="Landmark, allergies, or serving requests" {...register("notes")} />
          </div>
        </div>

        {error ? <p className="mt-5 text-sm text-red-600">{error}</p> : null}

        <Button className="mt-6 w-full" disabled={cart.length === 0 || isPending} type="submit">
          {isPending ? "Placing Order..." : "Place Order"}
        </Button>
      </form>

      <aside className="rounded-[2rem] border border-[#1b1612]/10 bg-[#1b1612] p-6 text-white shadow-glow">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Order Summary</h2>
          <p className="text-sm uppercase tracking-[0.24em] text-primary">{cart.length} Items</p>
        </div>

        <div className="mt-6 space-y-4">
          {cart.length === 0 ? (
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm text-white/70">
              Your cart is empty. Add dishes from the menu to begin checkout.
            </div>
          ) : null}

          {cart.map(({ item, quantity, notes }) => (
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={item.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="mt-1 text-sm text-white/60">Qty {quantity}</p>
                </div>
                <p className="font-semibold text-primary">{formatCurrency(item.price * quantity)}</p>
              </div>
              {notes ? <p className="mt-3 text-sm leading-6 text-white/60">Note: {notes}</p> : null}
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
          <div className="flex items-center justify-between text-white/70">
            <span>Subtotal</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
          <div className="flex items-center justify-between text-white/70">
            <span>Service promise</span>
            <span>Freshly prepared</span>
          </div>
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(cartTotal)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
