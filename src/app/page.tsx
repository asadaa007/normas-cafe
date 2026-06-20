import { HeroSection } from "@/components/sections/hero-section";
import {
  MileHighPiesSection,
  SignatureDishesSection,
} from "@/components/sections/signature-dishes-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { CommunitySection } from "@/components/sections/community-section";
import {
  CateringSection,
  GiftCardsSection,
  MerchSection,
} from "@/components/sections/catering-merch-section";
import { LocationsSection } from "@/components/sections/locations-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import {
  AwardsSection,
  InstagramSection,
  VipSection,
} from "@/components/sections/awards-vip-section";
import { VipSignupSection } from "@/components/sections/vip-signup-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SignatureDishesSection />
      <MileHighPiesSection />
      <TimelineSection />
      <CommunitySection />
      <CateringSection />
      <MerchSection />
      <GiftCardsSection />
      <LocationsSection />
      <TestimonialsSection />
      <AwardsSection />
      <VipSection />
      <VipSignupSection />
      <InstagramSection />
    </>
  );
}
