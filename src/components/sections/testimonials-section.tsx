"use client";

import { useState } from "react";
import { awards } from "@/lib/data/content";
import { siteConfig } from "@/lib/data/site";

const quotes = [
  { quote: "Best chicken fried steak in Texas — generous portions and cream gravy that tastes like Sunday at grandma's.", author: "D Magazine" },
  { quote: "A Dallas institution — one of the 20 essential Dallas restaurants.", author: "Dallas Eater" },
  { quote: "The ultimate everyman restaurant — Mile-High Pies alone are worth the trip.", author: "Dallas Observer" },
  { quote: "One of the 23 most essential food experiences in Dallas.", author: "Thrillist" },
  { quote: "Best Big Breakfast in Texas.", author: "Travel Channel" },
];

export function TestimonialsSection() {
  const [i, setI] = useState(0);
  const q = quotes[i];

  return (
    <section className="section-pad bg-normas-red text-white">
      <div className="container-normas max-w-4xl text-center">
        <p className="eyebrow !text-normas-gold">Testimonials</p>
        <h2 className="display-heading mt-2">A Dallas favorite for nearly 70 years</h2>
        <blockquote className="mt-10 font-display text-2xl leading-relaxed md:text-3xl">
          &ldquo;{q.quote}&rdquo;
        </blockquote>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-normas-gold">— {q.author}</p>
        <div className="mt-8 flex justify-center gap-2">
          {quotes.map((_, idx) => (
            <button key={idx} type="button" onClick={() => setI(idx)} aria-label={`Quote ${idx + 1}`} className={`h-2.5 w-2.5 rounded-full ${idx === i ? "bg-white" : "bg-white/40"}`} />
          ))}
        </div>
        <a href={siteConfig.reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-white/80 hover:text-white hover:underline">
          Leave us a review →
        </a>
      </div>
    </section>
  );
}
