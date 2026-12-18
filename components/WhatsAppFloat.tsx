import { ChatIcon } from "@/components/icons";
import { business } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${business.name} on WhatsApp`}
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-green-700 px-4 font-semibold text-white shadow-lg shadow-navy-950/30 transition-colors hover:bg-green-800"
    >
      <ChatIcon className="size-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
