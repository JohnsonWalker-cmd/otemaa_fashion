import Image from "next/image";
import Link from "next/link";
import { HowItWorks } from "@/components/HowItWorks";
import { LocationHours } from "@/components/LocationHours";
import { SectionHeading } from "@/components/SectionHeading";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  business,
  categories,
  categoryDetails,
  gallery,
  heroImage,
  type Category,
  type GalleryItem,
} from "@/content/site";

const categoryCovers: Partial<Record<Category, GalleryItem>> = {
  Women: gallery[1],
  Children: gallery[8],
};

const featured = [gallery[3], gallery[4], gallery[9], gallery[2]];

export default function Home() {
  return (
    <>
      <section className="bg-navy-900 px-4 pt-10 pb-16 text-cream md:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-widest text-gold-400 uppercase">
              {business.motto}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight font-bold sm:text-5xl">
              {business.tagline} in <span className="text-gold-400">{business.city}</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-cream/85">
              Send us your style, and we&apos;ll sew it to your measurements. Ready-made pieces are
              available too, right here in {business.area}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/custom-orders#quote"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold-400 px-6 font-semibold text-navy-900 transition-colors hover:bg-gold-300"
              >
                Request a custom order
              </Link>
              <Link
                href="/shop"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-gold-400 px-6 font-semibold text-gold-400 transition-colors hover:bg-gold-400 hover:text-navy-900"
              >
                Shop ready-made
              </Link>
            </div>
          </div>
          <Image
            src={heroImage.image}
            alt={heroImage.alt}
            preload
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="mx-auto w-full max-w-md rounded-2xl border-4 border-gold-400/60 object-cover shadow-2xl"
          />
        </div>
      </section>

      <section aria-labelledby="what-we-make" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            id="what-we-make"
            eyebrow="What we make"
            title="Clothes for the whole family"
            description="Every piece is cut and sewn by hand to fit you."
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {categories.map((category) => {
              const photo = categoryCovers[category];
              const details = categoryDetails[category];
              return (
                <li
                  key={category}
                  className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm"
                >
                  {photo ? (
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      placeholder="blur"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="aspect-4/3 w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-4/3 items-center justify-center bg-navy-900 p-6 text-center font-serif text-2xl text-gold-400">
                      {details.title}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold text-navy-900">{details.title}</h3>
                    <p className="mt-2 text-ink/80">{details.description}</p>
                    {photo ? (
                      <Link
                        href="/custom-orders#gallery"
                        className="mt-4 inline-flex min-h-11 items-center font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4"
                      >
                        See our {category.toLowerCase()}&apos;s work
                      </Link>
                    ) : (
                      <WhatsAppButton
                        variant="navy"
                        message={`Hi! I'd like to ask about ${category.toLowerCase()}'s wear.`}
                        className="mt-4 self-start"
                      >
                        Ask about {category.toLowerCase()}&apos;s wear
                      </WhatsAppButton>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="our-work" className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            id="our-work"
            eyebrow="Our work"
            title="Recent pieces"
            description="A few outfits we've made for our customers."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featured.map((item) => (
              <li key={item.image.src} className="overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="aspect-3/4 w-full object-cover"
                />
              </li>
            ))}
          </ul>
          <Link
            href="/custom-orders#gallery"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-navy-900 px-6 font-semibold text-cream transition-colors hover:bg-navy-800"
          >
            See all our work
          </Link>
        </div>
      </section>

      <HowItWorks />

      <section aria-labelledby="rush" className="bg-gold-400 px-4 py-12 text-navy-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="rush" className="font-serif text-3xl font-bold">
              Need it urgently?
            </h2>
            <p className="mt-2 text-lg">
              We offer priority service for rush orders, for an extra fee.
            </p>
          </div>
          <WhatsAppButton
            variant="navy"
            message="Hi! I need an outfit urgently. Can you help with a rush order?"
          >
            Ask about a rush order
          </WhatsAppButton>
        </div>
      </section>

      <Testimonials />

      <LocationHours />
    </>
  );
}
