import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { SectionImageBg } from "@/components/ui/section-image-bg";

const merchImage =
  "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery2.webp";

export function CateringSection() {
  return (
    <section className="relative min-h-[28rem] overflow-hidden">
      <Image
        src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/catering%20promo.webp"
        alt="Norma's Cafe catering"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-normas-charcoal/85" />
      <div className="relative z-10 section-pad">
        <div className="container-normas max-w-2xl">
          <p className="eyebrow !text-normas-gold">Catering</p>
          <h2 className="display-heading mt-2 text-white">Comfort food for your crowd</h2>
          <p className="mt-4 text-lg text-white/85">
            Bring the comfort of Texas home or to your next event — hearty breakfasts, award-winning chicken-fried steak, and Mile-High Pies for banquets, weddings, corporate events, and graduations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.cateringOrderUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Start Catering Order
            </a>
            <Link href="/catering" className="btn-cream">Request Custom Quote</Link>
          </div>
          <a href={`mailto:${siteConfig.cateringEmail}`} className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 hover:text-normas-gold">
            <Mail className="h-4 w-4" /> {siteConfig.cateringEmail}
          </a>
        </div>
      </div>
    </section>
  );
}

export function MerchSection() {
  return (
    <SectionImageBg image={merchImage} overlay="warm" className="section-pad section-bg-warm">
      <div className="container-normas">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Norma&apos;s Merch</p>
            <h2 className="display-heading mt-2">Wear the legend</h2>
            <p className="mt-4 text-normas-brown">
              From a comfort food craving to a Norma&apos;s branded hoodie — tees, sweatshirts, tumblers, and mugs. Bulk savings start at 4 units.
            </p>
            <Link href="/shop" className="btn-primary mt-6">
              Shop Merch Store
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery2.webp",
              "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery3.webp",
            ].map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden heritage-border bg-white shadow-md">
                <Image src={src} alt="Norma's Cafe merchandise" fill className="object-cover" sizes="25vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionImageBg>
  );
}

const giftCardImage =
  "https://normascafe.com/spillover/proto/normascafe/images/design/gift-card.webp";

export function GiftCardsSection() {
  return (
    <SectionImageBg image={giftCardImage} overlay="warm" className="section-pad section-bg-tan border-y-4 border-normas-red">
      <div className="container-normas text-center">
        <p className="eyebrow">Gift Cards</p>
        <h2 className="display-heading mt-2 text-normas-charcoal">Support local. Give comfort food.</h2>
        <p className="mx-auto mt-4 max-w-xl text-normas-brown">
          Treat a friend to a homemade meal or celebrate a special event with a Norma&apos;s Cafe electronic gift card — valid at any dine-in location.
        </p>
        <Link href="/gift-cards" className="btn-primary mt-8">
          Buy Gift Cards
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </SectionImageBg>
  );
}
