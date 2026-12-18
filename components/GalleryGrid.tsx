"use client";

import Image from "next/image";
import { useState } from "react";
import { CategoryFilter, type CategoryOption } from "@/components/CategoryFilter";
import { categories, type GalleryItem } from "@/content/site";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<CategoryOption>("All");
  const options: CategoryOption[] = [
    "All",
    ...categories.filter((category) => items.some((item) => item.category === category)),
  ];
  const visible = active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <CategoryFilter
        label="Filter gallery by category"
        options={options}
        active={active}
        onChange={setActive}
      />
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "photo" : "photos"}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <li key={item.image.src} className="overflow-hidden rounded-xl bg-white shadow-sm">
            <Image
              src={item.image}
              alt={item.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="aspect-3/4 w-full object-cover object-right-top"
            />
            <p className="px-3 py-2 text-sm font-medium text-ink/75">{item.category}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
