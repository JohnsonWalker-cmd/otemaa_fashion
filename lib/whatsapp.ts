import { business } from "@/content/site";

export function whatsappLink(message: string = `Hi! I found ${business.name} on your website.`) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
