"use client";

import { useState } from "react";
import { locations } from "@/lib/data/locations";

export function VipSignupSection() {
  const [done, setDone] = useState(false);

  const sectionClass =
    "section-pad section-bg-tan checkered-bg border-y-4 border-normas-gold";

  if (done) {
    return (
      <section className={sectionClass}>
        <div className="container-normas max-w-xl text-center">
          <div className="heritage-border bg-white p-8 shadow-md">
            <p className="font-display text-2xl">Welcome to the family!</p>
            <p className="mt-2 text-normas-brown">You&apos;re on the list. Pull up a chair — we&apos;ll be in touch soon.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={sectionClass}>
      <div className="container-normas max-w-2xl">
        <form
          onSubmit={(e) => { e.preventDefault(); setDone(true); }}
          className="heritage-border space-y-4 bg-white p-6 shadow-md md:p-8"
        >
          <h2 className="font-display text-2xl text-center">Join Our Mailing List</h2>
          <p className="text-center text-sm text-normas-brown">Sign up for our newsletter &amp; get exclusive offers and invites!</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <input required name="firstName" placeholder="First Name *" className="field-input" />
            <input required name="lastName" placeholder="Last Name *" className="field-input" />
          </div>
          <input required type="email" name="email" placeholder="Email *" className="field-input" />
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="date" name="birthday" placeholder="Birthday" className="field-input" aria-label="Birthday" />
            <input type="date" name="anniversary" placeholder="Anniversary" className="field-input" aria-label="Anniversary" />
          </div>
          <select name="location" className="field-input" defaultValue="">
            <option value="" disabled>Location</option>
            {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            <option value="addison">Addison</option>
          </select>
          <select name="hear" className="field-input" defaultValue="">
            <option value="" disabled>How did you hear about us?</option>
            {["Word of Mouth","Facebook","Instagram","Twitter","YouTube","Google","In the News","Ad","Signage","Event or Promotion","Other"].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary w-full">Register</button>
        </form>
      </div>
    </section>
  );
}
