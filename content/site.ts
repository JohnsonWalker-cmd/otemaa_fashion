import type { StaticImageData } from "next/image";

import childrenAnkaraTulleDress from "@/public/images/gallery/children-ankara-tulle-dress.jpg";
import childrenBoysShirtTrousersSet from "@/public/images/gallery/children-boys-shirt-trousers-set.jpg";
import childrenGoldBrocadeDressFlat from "@/public/images/gallery/children-gold-brocade-dress-flat.jpg";
import childrenGoldBrocadeDress from "@/public/images/gallery/children-gold-brocade-dress.jpg";
import womenBlushFlaredDress from "@/public/images/gallery/women-blush-flared-dress.jpg";
import womenFloralSkirtDress from "@/public/images/gallery/women-floral-skirt-dress.jpg";
import womenPeplumTopFlaredSkirt from "@/public/images/gallery/women-peplum-top-flared-skirt.jpg";
import womenPolkaDotDress from "@/public/images/gallery/women-polka-dot-dress.jpg";
import womenRuffleSleeveDress from "@/public/images/gallery/women-ruffle-sleeve-dress.jpg";
import womenTieDyeTwoPiece from "@/public/images/gallery/women-tie-dye-two-piece.jpg";

export const business = {
  name: "Otemaa's Fashion",
  tagline: "Custom clothing for women, men and children",
  motto: "Strength in Simplicity",
  location: "Sokoban, Kumasi",
  city: "Kumasi",
  area: "Sokoban",
  country: "Ghana",
  whatsapp: "233000000000",
  hours: {
    days: "Monday – Friday",
    time: "7:00am – 5:30pm",
    closed: "Closed Saturday and Sunday",
  },
  payment: "Mobile Money, or cash in store",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sokoban%2C+Kumasi%2C+Ghana",
} as const;

export const categories = ["Women", "Men", "Children"] as const;
export type Category = (typeof categories)[number];

export const categoryDetails: Record<Category, { title: string; description: string }> = {
  Women: {
    title: "Women",
    description: "Dresses, skirts and tops, kaba and slit, and outfits for every occasion.",
  },
  Men: {
    title: "Men",
    description: "Shirts, trousers, kaftans and smart wear, cut to your measurements.",
  },
  Children: {
    title: "Children",
    description: "Party dresses, school wear and matching sets for boys and girls.",
  },
};

export type GalleryItem = {
  image: StaticImageData;
  alt: string;
  category: Category;
};

export const gallery: GalleryItem[] = [
  {
    image: womenPeplumTopFlaredSkirt,
    alt: "Red print peplum top with a short-sleeved collar, worn over a full magenta flared skirt",
    category: "Women",
  },
  {
    image: womenPolkaDotDress,
    alt: "Green and white polka-dot midi dress with flutter sleeves, a smocked waist and a handkerchief hem",
    category: "Women",
  },
  {
    image: womenRuffleSleeveDress,
    alt: "Blue and green print dress with ruffled sleeves, a wrap neckline and a full gathered skirt",
    category: "Women",
  },
  {
    image: womenFloralSkirtDress,
    alt: "Fitted magenta bodice with an asymmetric neckline and a pink floral gathered skirt",
    category: "Women",
  },
  {
    image: womenTieDyeTwoPiece,
    alt: "Green tie-dye one-shoulder top with a layered asymmetric skirt",
    category: "Women",
  },
  {
    image: womenBlushFlaredDress,
    alt: "Blush pink square-neck dress with short sleeves and a pleated flared skirt",
    category: "Women",
  },
  {
    image: childrenGoldBrocadeDress,
    alt: "Smiling girl twirling in a gold brocade dress with puff sleeves and a bow at the waist",
    category: "Children",
  },
  {
    image: childrenGoldBrocadeDressFlat,
    alt: "Gold brocade girl's dress with puff sleeves and a bow, laid flat on marble",
    category: "Children",
  },
  {
    image: childrenAnkaraTulleDress,
    alt: "Girl's blue and green African-print layered dress with gold trim and a green tulle underskirt",
    category: "Children",
  },
  {
    image: childrenBoysShirtTrousersSet,
    alt: "Boy's light blue textured shirt with a mandarin collar and matching trousers",
    category: "Children",
  },
];

export const heroImage = gallery[6];

export type Product = {
  name: string;
  price: number;
  sizes: string[];
  category: Category;
  image: StaticImageData;
  alt: string;
  available: boolean;
};

export const products: Product[] = [];

export const howItWorks = [
  {
    title: "Send your style",
    description: "Share a picture of the style you want and tell us the occasion and date.",
  },
  {
    title: "Get a quote",
    description: "We reply on WhatsApp with a price and how long it will take.",
  },
  {
    title: "Pay and get measured",
    description: "Pay by Mobile Money or cash, then come in for your measurements and fitting.",
  },
  {
    title: "Collect",
    description: "Pick up your outfit in Sokoban, or ask about delivery.",
  },
];

export const testimonials = [
  {
    quote: "My daughter's party dress was perfect. Everyone asked where we got it.",
    name: "Akosua",
    detail: "Children's party dress",
  },
  {
    quote: "She understood the style from one picture and finished before my event.",
    name: "Abena",
    detail: "Custom dress",
  },
  {
    quote: "Neat stitching and a great fit. I keep coming back for my outfits.",
    name: "Efua",
    detail: "Regular customer",
  },
];

export const policies = [
  {
    title: "Payment",
    description: `${business.payment}. Payment terms for custom orders: [to be confirmed].`,
  },
  {
    title: "Rush orders",
    description: "Need it urgently? Priority service is available for an extra fee.",
  },
  {
    title: "Collection",
    description: "Collection period for finished orders: [to be confirmed].",
  },
  {
    title: "Delivery",
    description:
      "Delivery is available on request and arranged on WhatsApp. Fees depend on location.",
  },
];
