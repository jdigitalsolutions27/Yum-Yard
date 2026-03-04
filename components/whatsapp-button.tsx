import { MessageCircleMore } from "lucide-react";

import { SOCIAL_LINKS } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      className="fixed bottom-24 right-4 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105 md:flex"
      href={SOCIAL_LINKS.whatsapp}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircleMore className="h-6 w-6" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
