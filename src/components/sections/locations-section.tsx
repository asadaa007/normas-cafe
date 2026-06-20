import Link from "next/link";
import { ArrowRight, Navigation, Phone, Truck } from "lucide-react";
import { locations } from "@/lib/data/locations";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { SectionImageBg } from "@/components/ui/section-image-bg";

const locationsImage =
  "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery10.webp";

export function LocationsSection() {
  return (
    <SectionImageBg image={locationsImage} overlay="warm" className="section-pad section-bg-white">
      <div className="container-normas">
        <div className="text-center">
          <p className="eyebrow">Locations</p>
          <h2 className="display-heading mt-2">Find your neighborhood Norma&apos;s</h2>
          <p className="mx-auto mt-4 max-w-2xl text-normas-brown">
            Five full-service cafes and two pickup &amp; delivery kitchens across DFW — always a place for you at the table.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc) => (
            <article key={loc.id} className="heritage-border flex flex-col bg-white/95 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl">{loc.name}</h3>
                {loc.isFlagship && (
                  <span className="bg-normas-gold px-2 py-0.5 text-[10px] font-bold uppercase text-normas-charcoal">Flagship</span>
                )}
              </div>
              <span className={cn("mt-2 inline-flex w-fit items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase", loc.type === "dine-in" ? "bg-normas-red text-white" : "bg-normas-charcoal text-white")}>
                {loc.type === "dine-in" ? "Dine-In" : <><Truck className="h-3 w-3" /> Pickup & Delivery</>}
              </span>
              <p className="mt-3 text-sm text-normas-brown">{loc.address}, {loc.city}, {loc.state}</p>
              <a href={`tel:${loc.phone.replace(/\D/g, "")}`} className="mt-1 inline-flex items-center gap-1 text-sm font-semibold hover:text-normas-red">
                <Phone className="h-3 w-3" /> {loc.phone}
              </a>
              <p className="text-xs text-normas-red">{loc.hours}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-4">
                <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-normas-red">
                  <Navigation className="mr-1 inline h-3 w-3" />Directions
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/locations" className="btn-outline">View Map & All Locations <ArrowRight className="h-4 w-4" /></Link>
          <p className="mt-4">
            <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-normas-red hover:underline">Order Online →</a>
          </p>
        </div>
      </div>
    </SectionImageBg>
  );
}
