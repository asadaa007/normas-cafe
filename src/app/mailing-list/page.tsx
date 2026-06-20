import type { Metadata } from "next";
import { VipSignupSection } from "@/components/sections/vip-signup-section";

export const metadata: Metadata = {
  title: "VIP Club",
  description: "Join Norma's Cafe VIP Club — exclusive offers, birthday treats, and event invites.",
};

export default function MailingListPage() {
  return (
    <>
      <section className="bg-normas-red py-16 text-white md:py-20">
        <div className="container-normas text-center">
          <p className="eyebrow !text-normas-gold">VIP Club</p>
          <h1 className="display-heading mt-2">Mailing List</h1>
          <p className="mx-auto mt-4 max-w-lg text-white/90">
            Sign up for our newsletter &amp; get exclusive offers and invites!
          </p>
        </div>
      </section>
      <VipSignupSection />
    </>
  );
}
