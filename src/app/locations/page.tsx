import type { Metadata } from "next";
import Image from "next/image";
import { Navigation, Phone, Truck, MapPin } from "lucide-react";
import { locations } from "@/lib/data/locations";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Find your nearest Norma's Cafe in Oak Cliff, North Dallas, Frisco, Park Lane, Plano, Garland, or Fairview. Open daily 7am–8pm.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-normas-charcoal">
        <Image
          src="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery10.webp"
          alt="Norma's Cafe locations"
          fill
          className="object-cover opacity-50"
          priority
          sizes="100vw"
        />
        <div className="relative z-10 container-normas pb-12 pt-28">
          <h1 className="display-heading text-white">Locations</h1>
          <p className="mt-3 max-w-xl text-white/85">Five full-service cafes and two pickup &amp; delivery kitchens across DFW.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-normas">
          <div className="mb-12 overflow-hidden heritage-border">
            <iframe
              title="Norma's Cafe locations map"
              src="https://www.google.com/maps/d/u/3/embed?mid=1PN8fpJnwKAOB9ThLYRFhhoMhR0CVFvE&ehbc=2E312F"
              className="h-[450px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {locations.map((location) => (
              <article key={location.id} className="overflow-hidden heritage-border bg-white">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={location.image}
                    alt={`Norma's Cafe ${location.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {location.isFlagship && (
                    <span className="absolute left-4 top-4 bg-normas-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-normas-charcoal">
                      Flagship
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl">{location.name}</h2>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold uppercase",
                        location.type === "dine-in"
                          ? "bg-normas-red/10 text-normas-red"
                          : "bg-normas-gold/20 text-normas-brown",
                      )}
                    >
                      {location.type === "dine-in" ? (
                        <>
                          <MapPin className="h-3 w-3" /> Dine-In
                        </>
                      ) : (
                        <>
                          <Truck className="h-3 w-3" /> Pickup & Delivery
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-3 text-normas-brown">{location.description}</p>
                  <div className="mt-4 space-y-1 text-sm">
                    <p>
                      {location.address}, {location.city}, {location.state} {location.zip}
                    </p>
                    <a
                      href={`tel:${location.phone.replace(/\D/g, "")}`}
                      className="inline-flex items-center gap-1 font-semibold text-normas-charcoal hover:text-normas-red"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {location.phone}
                    </a>
                    <p className="text-normas-red">{location.hours}</p>
                    {location.hoursNote && <p className="text-normas-brown">{location.hoursNote}</p>}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                      <Navigation className="h-4 w-4" />
                      Directions
                    </a>
                    <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">Order</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
