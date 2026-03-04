import { NextResponse } from "next/server";
import { z } from "zod";

const orderPayloadSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  orderType: z.enum(["delivery", "pickup"]),
  cart: z.array(
    z.object({
      item: z.object({
        id: z.string(),
        name: z.string(),
        price: z.number()
      }),
      quantity: z.number().min(1),
      notes: z.string().optional()
    })
  ),
  total: z.number().min(1)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = orderPayloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Invalid order payload." }, { status: 400 });
  }

  const year = new Date().getFullYear();
  const sequence = String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0");

  return NextResponse.json({
    success: true,
    id: `YY-${year}-${sequence}`
  });
}
