import type { ReactNode } from "react";
import { ChatIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/whatsapp";

const variants = {
  gold: "bg-gold-400 text-navy-900 hover:bg-gold-300",
  navy: "bg-navy-900 text-cream hover:bg-navy-800",
  outline: "border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900",
};

type WhatsAppButtonProps = {
  message?: string;
  variant?: keyof typeof variants;
  className?: string;
  children?: ReactNode;
};

export function WhatsAppButton({
  message,
  variant = "gold",
  className = "",
  children = "Chat on WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      <ChatIcon className="size-5" />
      {children}
      <span className="sr-only">(opens WhatsApp)</span>
    </a>
  );
}
