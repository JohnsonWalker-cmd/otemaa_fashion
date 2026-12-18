import { business } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-navy-900 px-6 py-16 text-center text-cream">
      <h1 className="font-serif text-4xl font-bold text-gold-400 sm:text-5xl">{business.name}</h1>
      <p className="mt-4 max-w-md text-lg">
        {business.tagline} in {business.location}.
      </p>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-gold-400 px-6 font-semibold text-navy-900 transition-colors hover:bg-gold-300"
      >
        Chat on WhatsApp
      </a>
      <p className="mt-6 text-sm text-cream/80">
        {business.hours.days}, {business.hours.time} · {business.hours.closed}
      </p>
    </main>
  );
}
