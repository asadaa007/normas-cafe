"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { locations } from "@/lib/data/locations";
import { siteConfig } from "@/lib/data/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Questions, compliments, or catering inquiries — we'd love to hear from you."
      />

      <section className="section-pad section-bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-3xl">Get in touch</h2>
            <div className="mt-6 space-y-4 text-normas-brown">
              <p>
                <strong className="text-normas-charcoal">Phone</strong>
                <br />
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="text-normas-red hover:underline">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <strong className="text-normas-charcoal">Catering</strong>
                <br />
                <a href={`mailto:${siteConfig.cateringEmail}`} className="text-normas-red hover:underline">
                  {siteConfig.cateringEmail}
                </a>
              </p>
              <p>
                <strong className="text-normas-charcoal">Hours</strong>
                <br />
                Open Daily: 7am – 8pm
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="border border-normas-gold bg-white p-8 text-center">
                <p className="font-display text-2xl">Message sent!</p>
                <p className="mt-2 text-normas-brown">We&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 border border-normas-tan bg-white p-6 md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required name="firstName" placeholder="First name *" className="field-input" />
                  <input required name="lastName" placeholder="Last name *" className="field-input" />
                </div>
                <input required type="email" name="email" placeholder="Email *" className="field-input w-full" />
                <select required name="location" defaultValue="" className="field-input w-full">
                  <option value="" disabled>Location *</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                  ))}
                </select>
                <select required name="topic" defaultValue="" className="field-input w-full">
                  <option value="" disabled>What is your message about? *</option>
                  <option value="general">General Questions</option>
                  <option value="compliments">Compliments or Comments</option>
                  <option value="catering">Catering Questions</option>
                </select>
                <textarea required name="message" placeholder="Your message *" rows={5} className="field-input w-full resize-none" />
                <Button type="submit" size="lg" className="w-full">Send Message</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
