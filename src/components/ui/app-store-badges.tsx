import Image from "next/image";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

type AppStoreBadgesProps = {
  className?: string;
  size?: "sm" | "md";
};

const sizes = {
  sm: { height: 36, className: "h-9" },
  md: { height: 40, className: "h-10" },
} as const;

export function AppStoreBadges({ className, size = "md" }: AppStoreBadgesProps) {
  const { height, className: heightClass } = sizes[size];

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={siteConfig.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex transition-opacity hover:opacity-85"
        aria-label="Download Norma's Cafe on the App Store"
      >
        <Image
          src={siteConfig.appStoreBadge}
          alt="Download on the App Store"
          width={120}
          height={height}
          className={cn("w-auto", heightClass)}
        />
      </a>
      <a
        href={siteConfig.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex transition-opacity hover:opacity-85"
        aria-label="Get Norma's Cafe on Google Play"
      >
        <Image
          src={siteConfig.playStoreBadge}
          alt="Get it on Google Play"
          width={135}
          height={height}
          className={cn("w-auto", heightClass)}
        />
      </a>
    </div>
  );
}
