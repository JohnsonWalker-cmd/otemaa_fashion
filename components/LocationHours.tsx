import { ClockIcon, MapPinIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { business } from "@/content/site";

export function LocationHours() {
  return (
    <section aria-labelledby="visit" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="visit"
          eyebrow="Visit us"
          title="Location and opening hours"
          description="Walk in for measurements and fittings, or message us first on WhatsApp."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex gap-4 rounded-xl border border-navy-900/10 bg-white p-6">
            <MapPinIcon className="size-7 shrink-0 text-gold-700" />
            <div>
              <h3 className="text-lg font-semibold text-navy-900">Location</h3>
              <p className="mt-1">
                {business.location}, {business.country}
              </p>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4"
              >
                Get directions<span className="sr-only"> (opens Google Maps)</span>
              </a>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-navy-900/10 bg-white p-6">
            <ClockIcon className="size-7 shrink-0 text-gold-700" />
            <div>
              <h3 className="text-lg font-semibold text-navy-900">Opening hours</h3>
              <p className="mt-1">
                {business.hours.days}, {business.hours.time}
              </p>
              <p className="mt-1 text-ink/75">{business.hours.closed}</p>
              <p className="mt-3 text-ink/80">Payment: {business.payment}</p>
            </div>
          </div>
        </div>
        <WhatsAppButton variant="navy" className="mt-8" />
      </div>
    </section>
  );
}
