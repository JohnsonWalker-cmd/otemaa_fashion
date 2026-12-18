import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { business, products } from "@/content/site";

export const metadata: Metadata = {
  title: "Shop ready-made clothes",
  description: `Ready-made clothes for women, men and children from ${business.name} in ${business.location}. Order on WhatsApp.`,
};

export default function ShopPage() {
  return (
    <div className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl font-bold text-navy-900 sm:text-5xl">Shop ready-made</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/80">
          Clothes we&apos;ve already sewn and are ready to wear.
          {products.length > 0 && " Tap Order on any item to buy it on WhatsApp."} Pick up in{" "}
          {business.area}, or ask about delivery.
        </p>

        <div className="mt-10">
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-2xl bg-navy-900 p-8 text-cream sm:p-12">
              <SectionHeading
                title="New pieces are on the way"
                description="Our ready-made collection is being updated. Message us to see what's available today."
                tone="dark"
              />
              <WhatsAppButton
                message="Hi! What ready-made clothes do you have available right now?"
                className="mt-8"
              >
                Ask what&apos;s available
              </WhatsAppButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
