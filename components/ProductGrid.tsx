"use client";

import Image from "next/image";
import { useState } from "react";
import { CategoryFilter, type CategoryOption } from "@/components/CategoryFilter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categories, type Product } from "@/content/site";
import { formatPrice, productMessage } from "@/lib/whatsapp";

export function ProductGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState<CategoryOption>("All");
  const options: CategoryOption[] = [
    "All",
    ...categories.filter((category) => products.some((product) => product.category === category)),
  ];
  const visible =
    active === "All" ? products : products.filter((product) => product.category === active);

  return (
    <div>
      <CategoryFilter
        label="Filter shop by category"
        options={options}
        active={active}
        onChange={setActive}
      />
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "item" : "items"}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((product) => (
          <li
            key={product.name}
            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm"
          >
            <div className="relative">
              <Image
                src={product.image}
                alt={product.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className={`aspect-3/4 w-full object-cover ${product.available ? "" : "opacity-60 grayscale"}`}
              />
              {!product.available && (
                <span className="absolute top-2 left-2 rounded-full bg-navy-900 px-3 py-1 text-sm font-semibold text-cream">
                  Sold out
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-3">
              <h3 className="font-semibold text-navy-900">{product.name}</h3>
              <p className="mt-1 text-lg font-bold text-gold-700">{formatPrice(product.price)}</p>
              <p className="mt-1 text-sm text-ink/75">Sizes: {product.sizes.join(", ")}</p>
              {product.available ? (
                <WhatsAppButton
                  variant="navy"
                  message={productMessage(product)}
                  className="mt-auto w-full px-3 text-sm"
                >
                  Order
                </WhatsAppButton>
              ) : (
                <p className="mt-auto pt-3 text-sm font-medium text-ink/75">
                  Ask on WhatsApp if it can be made again.
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
