import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { aboutCopy, awards, heritageTimeline } from "@/lib/data/content";
import { SectionImageBg } from "@/components/ui/section-image-bg";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "It all started in 1956 from a small Texas storefront in Oak Cliff. Norma's Cafe — Texas comfort food and Southern hospitality for nearly 70 years.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[45vh] items-end overflow-hidden">
        <Image
          src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/IMG_1549.webp"
          alt="Norma's Cafe Oak Cliff"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-normas-charcoal/70" />
        <div className="relative z-10 container-normas pb-12 pt-28">
          <p className="eyebrow !text-normas-gold">Our Story</p>
          <h1 className="display-heading text-white">About Us</h1>
        </div>
      </section>

      <section className="section-pad section-bg-white">
        <div className="container-normas grid gap-12 lg:grid-cols-2">
          <div className="space-y-6 text-lg leading-relaxed text-normas-brown">
            <p>{aboutCopy.intro}</p>
            <blockquote className="border-l-4 border-normas-gold pl-5 font-accent text-2xl text-normas-charcoal">
              &ldquo;We make more than great comfort food; we make great friends and memories.&rdquo;
              <footer className="mt-2 font-sans text-sm font-semibold not-italic text-normas-brown">— Ed Murph, Owner & Cafeteur</footer>
            </blockquote>
            <p>{aboutCopy.edMurph}</p>
            <p>{aboutCopy.breakfast}</p>
            <p>{aboutCopy.lunch}</p>
            <p>{aboutCopy.closing}</p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden heritage-border">
            <Image
              src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery10.webp"
              alt="Norma's Cafe dining room"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      <SectionImageBg
        image="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery15.webp"
        overlay="dark"
        className="section-pad text-white"
      >
        <div className="container-normas">
          <p className="eyebrow !text-normas-gold">Our History</p>
          <h2 className="display-heading">Timeline</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {heritageTimeline.map((t) => (
              <div key={t.year} className="border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-sm font-bold text-normas-gold">{t.year}</p>
                <h3 className="mt-1 font-display text-xl">{t.title}</h3>
                <p className="mt-2 text-sm text-white/70">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionImageBg>

      <section className="section-pad checkered-bg border-t-4 border-normas-red">
        <div className="container-normas">
          <h2 className="display-heading text-center">Awards</h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((a) => (
              <div key={a.title} className="heritage-border bg-white p-4 text-center">
                <p className="text-[10px] font-bold uppercase text-normas-red">{a.source}</p>
                <p className="mt-1 font-display text-sm">{a.title}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
          </p>
        </div>
      </section>
    </>
  );
}
