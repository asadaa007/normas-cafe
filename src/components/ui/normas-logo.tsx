import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { width: 140, height: 48, className: "h-10 w-auto sm:h-11" },
  md: { width: 180, height: 62, className: "h-14 w-auto" },
  lg: { width: 260, height: 90, className: "h-20 w-auto md:h-24" },
  xl: { width: 340, height: 118, className: "h-24 w-auto sm:h-28 md:h-32" },
} as const;

interface NormasLogoProps {
  size?: keyof typeof sizes;
  href?: string;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function NormasLogo({
  size = "sm",
  href = "/",
  className,
  priority = false,
  onClick,
}: NormasLogoProps) {
  const { width, height, className: sizeClass } = sizes[size];

  const image = (
    <Image
      src="/logo.webp"
      alt="Norma's Cafe"
      width={width}
      height={height}
      priority={priority}
      className={cn(sizeClass, "object-contain object-left", className)}
    />
  );

  if (!href) {
    return image;
  }

  return (
    <Link href={href} className="inline-flex shrink-0 items-center" onClick={onClick} aria-label="Norma's Cafe home">
      {image}
    </Link>
  );
}
