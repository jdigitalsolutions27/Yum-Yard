import { NextResponse } from "next/server";
import { z } from "zod";

const reservationSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.number().min(1).max(20),
  notes: z.string().optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Please complete all reservation fields." }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    message: `Reservation request received for ${parsed.data.date} at ${parsed.data.time}. Our team will contact you shortly.`
  });
}
