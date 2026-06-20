import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/lib/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of Norma's Cafe food, dining rooms, catering events, and Mile-High Pies across DFW.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-normas-charcoal">
        <Image
          src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery15.webp"
          alt="Norma's Cafe gallery"
          fill
          className="object-cover opacity-50"
          priority
          sizes="100vw"
        />
        <div className="relative z-10 container-normas pb-12 pt-28">
          <h1 className="display-heading text-white">Gallery</h1>
          <p className="mt-2 text-white/80">{galleryImages.length} photos from our kitchens and communities</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-normas">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img) => (
              <div key={img.src} className="group relative aspect-[4/3] overflow-hidden heritage-border">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
