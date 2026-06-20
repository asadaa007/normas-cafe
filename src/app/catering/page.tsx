import type { Metadata } from "next";
import { CateringContent } from "@/components/pages/catering-content";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Norma's Cafe catering for events across DFW — hearty breakfasts, chicken fried steak, and Mile-High Pies for any crowd.",
};

export default function CateringPage() {
  return <CateringContent />;
}
