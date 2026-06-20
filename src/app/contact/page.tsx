import type { Metadata } from "next";
import { ContactForm } from "@/components/pages/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Norma's Cafe — questions, compliments, and catering inquiries across DFW.",
};

export default function ContactPage() {
  return <ContactForm />;
}
