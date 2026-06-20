"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { breakfastMenu, lunchDinnerMenu, totalMenuItems } from "@/lib/data/menu-full";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import type { MenuCategory } from "@/lib/data/menu-full";

function MenuPanel({ categories }: { categories: MenuCategory[] }) {
  return (
    <div className="space-y-14">
      {categories.map((cat) => (
        <div key={cat.id} id={cat.id}>
          <h2 className="border-b-2 border-normas-red pb-3 font-display text-2xl md:text-3xl">{cat.name}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {cat.items.map((item) => (
              <div
                key={item.name}
                className={cn(
                  "heritage-border p-4",
                  item.featured && "border-l-4 border-l-normas-gold",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold leading-snug">
                    {item.name}
                    {item.featured && (
                      <span className="ml-2 text-[10px] font-bold uppercase text-normas-red">Signature</span>
                    )}
                  </h3>
                  <span className="shrink-0 font-bold text-normas-red">{item.price}</span>
                </div>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-normas-brown">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MenuContent() {
  const [tab, setTab] = useState<"breakfast" | "lunch">("breakfast");

  return (
    <>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-normas-charcoal">
        <Image
          src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery5.webp"
          alt="Norma's Cafe breakfast"
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
        <div className="relative z-10 container-normas pb-12 pt-28">
          <p className="eyebrow !text-normas-gold">Menus</p>
          <h1 className="display-heading text-white">Texas Comfort Food</h1>
          <p className="mt-3 max-w-xl text-white/85">
            eNORMAus breakfasts, blue plate specials, and Mile-High Pies — {totalMenuItems} items, breakfast served all day.
          </p>
        </div>
      </section>

      <section className="section-pad !pt-12 checkered-bg">
        <div className="container-normas max-w-5xl">
          <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex w-full border-2 border-normas-red sm:w-auto">
              <button
                type="button"
                onClick={() => setTab("breakfast")}
                className={cn(
                  "flex-1 px-6 py-3 text-xs font-bold uppercase tracking-widest sm:flex-none",
                  tab === "breakfast" ? "bg-normas-red text-white" : "bg-white text-normas-charcoal hover:bg-normas-cream",
                )}
              >
                Breakfast
              </button>
              <button
                type="button"
                onClick={() => setTab("lunch")}
                className={cn(
                  "flex-1 px-6 py-3 text-xs font-bold uppercase tracking-widest sm:flex-none",
                  tab === "lunch" ? "bg-normas-red text-white" : "bg-white text-normas-charcoal hover:bg-normas-cream",
                )}
              >
                Lunch & Dinner
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Order Online</a>
              <Link href="/shop" className="btn-outline">Shop Merch</Link>
            </div>
          </div>

          {tab === "breakfast" ? <MenuPanel categories={breakfastMenu} /> : <MenuPanel categories={lunchDinnerMenu} />}

          <p className="mt-12 border-t border-normas-tan pt-6 text-center text-sm text-normas-brown">
            Prices subject to change. Breakfast served all day at all locations.
          </p>
        </div>
      </section>
    </>
  );
}
