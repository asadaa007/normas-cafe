"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { locations } from "@/lib/data/locations";

export function CareersForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Careers"
        subtitle="Join a Dallas institution — we're always looking for friendly faces who love great food and great people."
        image="https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery10.webp"
      />

      <section className="section-pad section-bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-lg text-normas-brown">
            Norma&apos;s Cafe employs nearly 300 team members across DFW. Whether you&apos;re
            a server, cook, host, or dishwasher — there&apos;s always a place for you at
            our table.
          </p>

          {submitted ? (
            <div className="mt-10 border border-normas-gold bg-white p-8 text-center">
              <p className="font-display text-2xl">Application received!</p>
              <p className="mt-2 text-normas-brown">Our team will review and be in touch.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-4 border border-normas-tan bg-white p-6 md:p-8">
              <h2 className="font-display text-2xl">Apply now</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="firstName" placeholder="First name *" className="field-input" />
                <input required name="lastName" placeholder="Last name *" className="field-input" />
              </div>
              <input required type="email" name="email" placeholder="Email *" className="field-input w-full" />
              <input required type="tel" name="phone" placeholder="Phone *" className="field-input w-full" />
              <div className="grid gap-4 sm:grid-cols-2">
                <select required name="position" defaultValue="" className="field-input">
                  <option value="" disabled>Position *</option>
                  <option value="supervisor">Supervisor</option>
                  <option value="server">Server</option>
                  <option value="cook">Cook</option>
                  <option value="dishwasher">Dishwasher</option>
                  <option value="hostess">Hostess</option>
                  <option value="cashier">Cashier</option>
                </select>
                <select name="availability" defaultValue="" className="field-input">
                  <option value="" disabled>Availability</option>
                  <option value="full">Full Time</option>
                  <option value="part">Part Time</option>
                </select>
              </div>
              <select required name="location" defaultValue="" className="field-input w-full">
                <option value="" disabled>Preferred location *</option>
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
              <input type="date" name="startDate" className="field-input w-full" />
              <label className="flex items-start gap-3 text-sm text-normas-brown">
                <input required type="checkbox" className="mt-1" />
                I certify that I am over the age of 18 and authorized to work in the US.
              </label>
              <Button type="submit" size="lg" className="w-full">Submit Application</Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
