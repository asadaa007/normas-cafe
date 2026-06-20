"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export function MobileOrderBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t-2 border-normas-red bg-white p-3 shadow-2xl transition-transform duration-300 lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <a href={siteConfig.orderUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
        <ShoppingBag className="h-4 w-4" />
        Order Online
      </a>
    </div>
  );
}
