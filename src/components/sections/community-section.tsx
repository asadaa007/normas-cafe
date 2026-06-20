"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { communityPrograms, communityStats } from "@/lib/data/content";
import { SectionImageBg } from "@/components/ui/section-image-bg";

const communityImage =
  "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery18.webp";

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 2000, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.disconnect();
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return <span ref={ref}>{prefix}{n.toLocaleString()}{suffix}</span>;
}

export function CommunitySection() {
  return (
    <SectionImageBg image={communityImage} overlay="dark" className="section-pad text-white">
      <div className="container-normas">
        <div className="max-w-2xl">
          <p className="eyebrow !text-normas-gold">Norma&apos;s Cafe Cares</p>
          <h2 className="display-heading mt-2">Good food. Good people. Good done.</h2>
          <p className="mt-4 text-white/80">
            For more than 60 years, Norma&apos;s has supported the communities that made us — from Tip-A-Cop and Texas Chicken Fried Steak Day to 31+ years of free Thanksgiving meals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {communityStats.map((s) => (
            <div key={s.label} className="border border-white/15 bg-white/5 p-6 text-center backdrop-blur-sm">
              <p className="font-display text-3xl text-normas-gold">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {communityPrograms.slice(0, 6).map((p) => (
            <Link
              key={p.id}
              href={p.href}
              className="group border border-white/15 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-normas-gold/50 hover:bg-white/10"
            >
              <h3 className="font-display text-lg group-hover:text-normas-gold">{p.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-wide text-normas-gold/80">{p.partner}</p>
              <p className="mt-2 text-sm text-white/70">{p.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-normas-charcoal">
            Request a Donation
          </Link>
        </div>
      </div>
    </SectionImageBg>
  );
}
