"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, ShoppingBag } from "lucide-react";
import { homeGalleryImages, siteConfig } from "@/lib/data/site";
import { NormasLogo } from "@/components/ui/normas-logo";

export function HeroSection() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % homeGalleryImages.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-normas-charcoal">
      {homeGalleryImages.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Norma's Cafe — Texas comfort food since 1956"
          fill
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
          sizes="100vw"
        />
      ))}
      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 container-normas w-full pb-28 pt-28 lg:pb-32 lg:pt-28">
        <NormasLogo size="xl" priority className="mb-8 drop-shadow-md" />
        <div className="max-w-3xl">
          <p className="eyebrow !text-normas-gold">Since {siteConfig.founded}</p>
          <h1 className="display-heading mt-3 text-white">
            Dallas Comfort Food Tradition
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </a>
            <Link href="/locations" className="btn-cream">
              <MapPin className="h-4 w-4" />
              Find Your Location
            </Link>
            <Link href="/about" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-normas-charcoal">
              Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            <span>70 Years of Scratch Cooking</span>
            <span>·</span>
            <span>7 Locations</span>
            <span>·</span>
            <span>All-Day Breakfast</span>
            <span>·</span>
            <span>Mile-High Pies™</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 heritage-strip-bg border-t-4 border-normas-red py-4">
        <div className="container-normas flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-accent text-xl text-normas-charcoal">{siteConfig.tagline}</p>
          <div className="flex gap-3">
            <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-wider text-normas-charcoal hover:text-normas-red">
              iOS App
            </a>
            <span className="text-normas-brown">|</span>
            <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-wider text-normas-charcoal hover:text-normas-red">
              Android App
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
