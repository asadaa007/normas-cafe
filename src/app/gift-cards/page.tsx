import type { Metadata } from "next";
import Image from "next/image";
import { locations } from "@/lib/data/locations";

export const metadata: Metadata = {
  title: "Gift Cards",
  description: "Buy a Norma's Cafe electronic gift card — valid at dine-in locations across DFW.",
};

export default function GiftCardsPage() {
  const giftLocs = locations.filter((l) => l.giftCardUrl);

  return (
    <>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden">
        <Image
          src="https://normascafe.com/spillover/proto/normascafe/images/design/gift-card.webp"
          alt="Norma's Cafe gift card"
          fill
          className="object-cover"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-normas-charcoal/75" />
        <div className="relative z-10 container-normas pb-12 pt-28">
          <h1 className="display-heading text-white">Gift Cards</h1>
          <p className="mt-3 max-w-xl text-white/85">Support local and buy a gift card today!</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-normas max-w-3xl text-center">
          <p className="text-lg text-normas-brown">
            Treat a friend to a homemade meal, surprise a teacher with something sweet, or celebrate a birthday with a Norma&apos;s Cafe gift card! Select your location to purchase:
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {giftLocs.map((loc) => (
              <a key={loc.id} href={loc.giftCardUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                {loc.name}
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm italic text-normas-brown">
            *Electronic gift cards are not available for use at the Garland location, which only offers pickup and delivery.
          </p>
        </div>
      </section>
    </>
  );
}
