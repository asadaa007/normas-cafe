import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { signatureDishes } from "@/lib/data/content";
import { siteConfig } from "@/lib/data/site";

export function SignatureDishesSection() {
  return (
    <section className="section-pad section-bg-white border-t-4 border-normas-red">
      <div className="container-normas">
        <div className="text-center">
          <p className="eyebrow">Signature Plates</p>
          <h2 className="display-heading mt-2 text-normas-charcoal">The dishes that built us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-normas-brown">
            From eNORMAus award-winning chicken fried steak to scratch-made blue plate specials — Texas-size portions, every time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish) => (
            <Link key={dish.name} href={dish.href} className="heritage-border group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={dish.image} alt={dish.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="25vw" />
                <span className="absolute left-0 top-0 bg-normas-red px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">{dish.tag}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg leading-snug">{dish.name}</h3>
                  <span className="shrink-0 font-bold text-normas-red">{dish.price}</span>
                </div>
                <p className="mt-2 text-sm text-normas-brown">{dish.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/menu" className="btn-outline">
            View Full Menu — {98} Items
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MileHighPiesSection() {
  return (
    <section className="relative overflow-hidden bg-normas-red py-20 text-white md:py-28">
      <Image
        src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery17.webp"
        alt=""
        fill
        className="object-cover opacity-20"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-normas-red/85" />
      <div className="relative z-10 container-normas grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-square max-w-lg overflow-hidden border-4 border-normas-gold lg:mx-0">
          <Image
            src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/coconut%20pie.webp"
            alt="Norma's Cafe Mile-High Pie"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="eyebrow !text-normas-gold">Mile-High Pies™</p>
          <h2 className="display-heading mt-2">Life is short.<br />Eat dessert first.</h2>
          <p className="mt-4 text-lg text-white/90">
            Lemon, coconut, chocolate — towering slices of Texas tradition. Seasonal cobblers, fruit pies, and whole pies boxed to go from $19.95.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-white/80">
            <li>· Mile-High Pies by the slice — from $4.71</li>
            <li>· Seasonal cobblers — cup $4.53 · bowl $5.96</li>
            <li>· Whole pies boxed to go — $19.95 – $22.96</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu#life-s-too-short-eat-dessert-first" className="btn-cream">View Dessert Menu</Link>
            <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-normas-red">
              Order Online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
