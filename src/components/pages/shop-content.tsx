"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShoppingBag } from "lucide-react";
import { SectionImageBg } from "@/components/ui/section-image-bg";
import { siteConfig } from "@/lib/data/site";
import {
  filterShopProducts,
  productHref,
  shopCategories,
  shopStore,
  type ShopCategoryId,
} from "@/lib/data/shop";
import { cn } from "@/lib/utils";

const PLACEHOLDER_IMAGE =
  "https://content.bespokelabs.co/images/theme/Shared/images/loading-product.png";

export function ShopContent() {
  const [category, setCategory] = useState<ShopCategoryId>("all");
  const products = useMemo(() => filterShopProducts(category), [category]);

  return (
    <>
      <SectionImageBg
        image="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery2.webp"
        overlay="dark"
        className="relative flex min-h-[40vh] items-end"
      >
        <div className="section-pad !pb-12 !pt-28 w-full">
          <div className="container-normas">
            <p className="eyebrow !text-normas-gold">Norma&apos;s Merch &amp; More</p>
            <h1 className="display-heading text-white">Shop</h1>
            <p className="mt-3 max-w-2xl text-white/85">{shopStore.description}</p>
          </div>
        </div>
      </SectionImageBg>

      <div className="heritage-strip-bg border-b-4 border-normas-red py-3 text-center">
        <p className="font-semibold text-normas-charcoal">{shopStore.tagline}</p>
      </div>

      <section className="section-pad section-bg-white">
        <div className="container-normas">
          <div className="flex flex-wrap gap-2 border-b border-normas-tan pb-6">
            {shopCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors",
                  category === cat.id
                    ? "bg-normas-red text-white"
                    : "bg-normas-cream text-normas-charcoal hover:bg-normas-tan",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-normas-brown">
            {products.length} items · Select a product to customize and checkout on the official MOQ1 store.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <a
                key={product.id}
                href={productHref(product.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-border group overflow-hidden bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-normas-cream">
                  <Image
                    src={product.image || PLACEHOLDER_IMAGE}
                    alt={product.name}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 50vw, 25vw"
                    unoptimized
                  />
                  <span className="absolute right-2 top-2 bg-normas-charcoal/80 px-2 py-1 text-[10px] font-bold uppercase text-white">
                    MOQ1
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-normas-red">
                    {product.category === "All" ? "Norma's Cafe" : product.category}
                  </p>
                  <h2 className="mt-1 font-semibold leading-snug group-hover:text-normas-red">
                    {product.name}
                  </h2>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-bold text-normas-red">{product.price}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-normas-brown">
                      Buy <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="heritage-border bg-normas-cream/50 p-6">
              <h2 className="font-display text-xl">Bulk savings</h2>
              <p className="mt-2 text-sm text-normas-brown">
                Mix and match Norma&apos;s branded items in one cart — automatic bulk discounts start at just 4 units on the MOQ1 store.
              </p>
            </div>
            <div className="heritage-border bg-normas-cream/50 p-6">
              <h2 className="font-display text-xl">Departments</h2>
              <ul className="mt-3 space-y-2">
                {shopStore.departments.map((d) => (
                  <li key={d.name}>
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-normas-red hover:underline"
                    >
                      {d.name} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={shopStore.storeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ShoppingBag className="h-4 w-4" />
              Open Full MOQ1 Store
            </a>
            <Link href="/gift-cards" className="btn-outline">
              Gift Cards
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Order Food Online
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
