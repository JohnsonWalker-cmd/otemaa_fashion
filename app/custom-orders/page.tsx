import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Policies } from "@/components/Policies";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { business, gallery } from "@/content/site";

export const metadata: Metadata = {
  title: "Custom orders",
  description: `Send your style and get a quote from ${business.name}, a seamstress in ${business.location}. Clothes for women, men and children, made to measure.`,
};

export default function CustomOrdersPage() {
  return (
    <>
      <div className="bg-navy-900 px-4 py-12 text-cream">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-serif text-4xl font-bold sm:text-5xl">Custom orders</h1>
          <p className="mt-3 max-w-2xl text-lg text-cream/85">
            Have a style in mind? Send us a picture and we&apos;ll make it to your measurements.
            Every job is quoted individually.
          </p>
        </div>
      </div>

      <section aria-labelledby="gallery" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            id="gallery"
            eyebrow="Our work"
            title="Gallery"
            description="Outfits we've made for our customers. Like a style? Mention it in your request."
          />
          <div className="mt-8">
            <GalleryGrid items={gallery} />
          </div>
        </div>
      </section>

      <HowItWorks />

      <section aria-labelledby="quote" className="bg-navy-900/5 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="quote"
            eyebrow="Get a quote"
            title="Request a custom order"
            description="Fill this in and we'll continue on WhatsApp with your price and timing."
          />
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      <Policies />
    </>
  );
}
