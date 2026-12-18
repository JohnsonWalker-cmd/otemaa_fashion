import { business, type Product } from "@/content/site";

export function whatsappLink(message: string = `Hi! I found ${business.name} on your website.`) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(price: number) {
  return `GH₵ ${price.toLocaleString("en-GH")}`;
}

export function productMessage(product: Product) {
  return [
    `Hi! I'd like to buy the ${product.name} (${formatPrice(product.price)}) from your website.`,
    "Size: ",
    "Pickup or delivery? (If delivery, my location is: )",
  ].join("\n");
}

export type QuoteRequest = {
  name: string;
  phone: string;
  category: string;
  outfit: string;
  occasion: string;
  neededBy: string;
  rush: boolean;
  ownFabric: string;
  notes: string;
};

export function quoteMessage(quote: QuoteRequest) {
  const lines = [
    `New custom order request – ${business.name}`,
    "",
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    `For: ${quote.category}`,
    `Outfit: ${quote.outfit}`,
  ];
  if (quote.occasion) lines.push(`Occasion: ${quote.occasion}`);
  lines.push(`Needed by: ${quote.neededBy}${quote.rush ? " (URGENT – rush order)" : ""}`);
  lines.push(`Own fabric: ${quote.ownFabric}`);
  if (quote.notes) lines.push(`Notes: ${quote.notes}`);
  lines.push("", "I'll send a picture of the style I want in this chat.");
  return lines.join("\n");
}
