import Image from "next/image";
import { cn } from "@/lib/utils";

type Overlay = "dark" | "cream" | "warm" | "red";

const overlays: Record<Overlay, string> = {
  dark: "bg-normas-charcoal/88",
  cream: "bg-gradient-to-b from-normas-cream/96 via-normas-cream/94 to-normas-tan/50",
  warm: "bg-gradient-to-br from-normas-cream/94 via-normas-tan/40 to-normas-cream/96",
  red: "bg-normas-red/92",
};

interface SectionImageBgProps {
  image: string;
  overlay?: Overlay;
  className?: string;
  imageClassName?: string;
  children: React.ReactNode;
}

export function SectionImageBg({
  image,
  overlay = "cream",
  className,
  imageClassName,
  children,
}: SectionImageBgProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <Image
        src={image}
        alt=""
        fill
        className={cn("object-cover scale-105", imageClassName)}
        sizes="100vw"
      />
      <div className={cn("absolute inset-0", overlays[overlay])} />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
