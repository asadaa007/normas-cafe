import type { Metadata } from "next";
import { CareersForm } from "@/components/pages/careers-form";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Norma's Cafe team — hiring servers, cooks, and more across DFW locations.",
};

export default function CareersPage() {
  return <CareersForm />;
}
