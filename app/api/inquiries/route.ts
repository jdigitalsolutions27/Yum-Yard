import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  message: z.string().min(10)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = inquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Please provide complete inquiry details." }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    message: "Thanks for contacting Yum Yard. The team will respond as soon as possible."
  });
}
