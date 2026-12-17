import { MessageCircle } from "lucide-react";

import { thymosConfig } from "@/config/thymos";

type WhatsAppCTAProps = {
  className?: string;
};

export function WhatsAppCTA({ className = "" }: WhatsAppCTAProps) {
  return (
    <a
      href={thymosConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-current/25 bg-transparent px-6 py-3 text-center text-sm font-semibold text-current transition-colors hover:bg-current/5 ${className}`}
    >
      <MessageCircle aria-hidden="true" size={17} strokeWidth={1.7} />
      Dúvidas e informações pelo WhatsApp
    </a>
  );
}
