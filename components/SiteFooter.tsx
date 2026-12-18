import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { business } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 px-4 pt-12 pb-28 text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold text-gold-400">{business.name}</p>
          <p className="mt-1 text-sm text-gold-300">{business.motto}</p>
          <p className="mt-4 text-cream/85">{business.tagline}.</p>
        </div>

        <div>
          <h2 className="font-semibold text-gold-400">Visit us</h2>
          <p className="mt-3">{business.location}</p>
          <p className="mt-1">
            {business.hours.days}, {business.hours.time}
          </p>
          <p className="mt-1 text-cream/85">{business.hours.closed}</p>
          <p className="mt-3 text-cream/85">Payment: {business.payment}</p>
        </div>

        <div>
          <h2 className="font-semibold text-gold-400">Explore</h2>
          <ul className="mt-3 space-y-0">
            <li>
              <Link href="/shop" className="inline-flex min-h-11 items-center hover:text-gold-300">
                Shop ready-made
              </Link>
            </li>
            <li>
              <Link
                href="/custom-orders"
                className="inline-flex min-h-11 items-center hover:text-gold-300"
              >
                Custom orders
              </Link>
            </li>
            <li>
              <Link
                href="/custom-orders#policies"
                className="inline-flex min-h-11 items-center hover:text-gold-300"
              >
                Policies
              </Link>
            </li>
          </ul>
          <WhatsAppButton variant="outline" className="mt-5" />
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-cream/15 pt-6 text-sm text-cream/70">
        © {business.name}. {business.location}, {business.country}.
      </p>
    </footer>
  );
}
