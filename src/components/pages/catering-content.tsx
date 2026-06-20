"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data/site";

export function CateringContent() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Catering"
        subtitle="Comfort food for any crowd, any occasion — from office lunches to wedding receptions."
        image="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/catering%20promo.webp"
      />

      <section className="section-pad checkered-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-normas-brown">
              Whether you&apos;re planning a birthday, anniversary, office lunch,
              holiday dinner, or private event, let Norma&apos;s Cafe bring the Texas
              home-cooking you love straight to your table. From hearty breakfasts to
              our award-winning chicken-fried steak and Mile-High Pies, we&apos;ve got
              your catering covered — morning, noon, or night.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <a
                  href={siteConfig.cateringOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start Catering Order
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`mailto:${siteConfig.cateringEmail}`}>Email Us</a>
              </Button>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-2xl">
            <h2 className="font-display text-3xl text-normas-charcoal">
              Request a custom quote
            </h2>
            <p className="mt-2 text-normas-brown">
              Fully customizable events welcome. Call{" "}
              <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="font-semibold text-normas-red">
                {siteConfig.phone}
              </a>{" "}
              or submit the form below.
            </p>

            {submitted ? (
              <div className="mt-8 border border-normas-gold bg-white p-8 text-center">
                <p className="font-display text-2xl">Thank you!</p>
                <p className="mt-2 text-normas-brown">
                  Our catering team will reach out within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4 border border-normas-tan bg-white p-6 md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required name="firstName" placeholder="First name *" className="field-input" />
                  <input required name="lastName" placeholder="Last name *" className="field-input" />
                </div>
                <input required type="email" name="email" placeholder="Email *" className="field-input w-full" />
                <input required type="tel" name="phone" placeholder="Phone *" className="field-input w-full" />
                <input name="eventAddress" placeholder="Event address" className="field-input w-full" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required name="eventZip" placeholder="Event zip *" className="field-input" />
                  <select required name="eventType" defaultValue="" className="field-input">
                    <option value="" disabled>Event type *</option>
                    <option value="banquet">Banquet</option>
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required type="date" name="eventDate" className="field-input" />
                  <input required name="guests" placeholder="Number of guests *" className="field-input" />
                </div>
                <textarea name="comments" placeholder="Additional details" rows={4} className="field-input w-full resize-none" />
                <Button type="submit" size="lg" className="w-full">
                  Submit Inquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
