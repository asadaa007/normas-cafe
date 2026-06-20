import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function PageHero({
  title,
  subtitle,
  image = "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery1.webp",
  align = "center",
  dark = true,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[45vh] items-end overflow-hidden">
      <Image src={image} alt="" fill className="object-cover" priority sizes="100vw" />
      <div
        className={cn(
          "absolute inset-0",
          dark ? "bg-normas-charcoal/75" : "hero-gradient",
        )}
      />
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 lg:px-8",
          align === "center" && "text-center",
        )}
      >
        <h1 className="font-display text-4xl text-white md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
