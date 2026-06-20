"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { moreNavLinks, primaryNavLinks, siteConfig } from "@/lib/data/site";
import type { NavLink } from "@/lib/data/site";
import { NormasLogo } from "@/components/ui/normas-logo";
import { cn } from "@/lib/utils";

function NavItem({
  link,
  scrolled,
  onClick,
  className,
}: {
  link: NavLink;
  scrolled: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const cls = cn(
    "font-semibold uppercase tracking-wide transition-colors",
    scrolled ? "text-normas-charcoal hover:text-normas-red" : "text-white/90 hover:text-normas-gold",
    className,
  );

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={cls} onClick={onClick}>
      {link.label}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const linkClass = "px-3 py-2 text-xs";

  return (
    <>
      <div className="hidden bg-normas-red text-center text-xs text-white sm:block">
        <div className="container-normas flex items-center justify-center gap-4 py-2">
          <span className="font-accent text-base">Life is short... eat dessert first!</span>
          <span className="hidden md:inline">·</span>
          <span className="hidden md:inline">Open Daily 7am – 8pm</span>
          <span className="hidden lg:inline">·</span>
          <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="hidden items-center gap-1 lg:inline-flex hover:underline">
            <Phone className="h-3 w-3" /> {siteConfig.phone}
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-normas-tan bg-white/95 shadow-md backdrop-blur-md"
            : "border-transparent bg-normas-charcoal",
        )}
      >
        <div className="container-normas flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <NormasLogo priority onClick={() => setOpen(false)} />

          <nav className="hidden items-center lg:flex">
            {primaryNavLinks.map((link) => (
              <NavItem key={link.label} link={link} scrolled={scrolled} className={linkClass} />
            ))}

            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                  scrolled ? "text-normas-charcoal hover:text-normas-red" : "text-white/90 hover:text-normas-gold",
                )}
              >
                More
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", moreOpen && "rotate-180")} />
              </button>
              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-2 min-w-[11rem] border border-normas-tan bg-white py-2 shadow-lg"
                >
                  {moreNavLinks.map((link) =>
                    link.external ? (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        className="block px-4 py-2.5 text-sm font-medium text-normas-charcoal hover:bg-normas-cream hover:text-normas-red"
                        onClick={() => setMoreOpen(false)}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        role="menuitem"
                        className="block px-4 py-2.5 text-sm font-medium text-normas-charcoal hover:bg-normas-cream hover:text-normas-red"
                        onClick={() => setMoreOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ),
                  )}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden !py-2.5 !text-xs sm:inline-flex"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden md:inline">Order Now</span>
              <span className="md:hidden">Order</span>
            </a>

            <button
              type="button"
              className={cn("p-2 lg:hidden", scrolled ? "text-normas-charcoal" : "text-white")}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-normas-charcoal pt-20 lg:hidden">
          <nav className="container-normas pb-8">
            <NormasLogo className="mb-6" onClick={() => setOpen(false)} />
            <a
              href={siteConfig.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mb-6 w-full"
              onClick={() => setOpen(false)}
            >
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </a>

            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-normas-gold">Menu</p>
            <div className="mb-6 space-y-1 border-b border-white/10 pb-4">
              {primaryNavLinks.map((link) => (
                <NavItem
                  key={link.label}
                  link={link}
                  scrolled={false}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-white hover:text-normas-gold"
                />
              ))}
            </div>

            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-normas-gold">More</p>
            <div className="space-y-1">
              {moreNavLinks.map((link) => (
                <NavItem
                  key={link.label}
                  link={link}
                  scrolled={false}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-white/80 hover:text-normas-gold"
                />
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
