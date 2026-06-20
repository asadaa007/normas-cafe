import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heritageTimeline } from "@/lib/data/content";
import { SectionImageBg } from "@/components/ui/section-image-bg";

const historyImage =
  "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/IMG_1549.webp";

export function TimelineSection() {
  return (
    <SectionImageBg image={historyImage} overlay="cream" className="section-pad checkered-bg">
      <div className="container-normas">
        <div className="text-center">
          <p className="eyebrow">Our History</p>
          <h2 className="display-heading mt-2 text-normas-charcoal">Since 1956 on Davis Street</h2>
          <p className="mx-auto mt-4 max-w-2xl text-normas-brown">
            From a small Oak Cliff storefront to seven locations across DFW — nearly 70 years of Texas comfort food and Southern hospitality.
          </p>
        </div>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-normas-red/40 md:left-1/2 md:-ml-px" />
          {heritageTimeline.map((item, i) => (
            <div
              key={item.year}
              className={`relative mb-10 flex flex-col md:flex-row ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="hidden flex-1 md:block" />
              <div className="absolute left-4 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-normas-red text-xs font-bold text-white shadow-md md:left-1/2">
                •
              </div>
              <div className="heritage-border ml-10 flex-1 bg-white/95 p-6 backdrop-blur-sm md:ml-0">
                <p className="text-sm font-bold uppercase tracking-widest text-normas-red">{item.year}</p>
                <h3 className="mt-1 font-display text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-normas-brown">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/about" className="btn-primary">
            Read Our Full Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionImageBg>
  );
}
