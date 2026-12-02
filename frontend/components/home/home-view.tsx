"use client";

import { HeroSection } from "@/components/home/sections/hero/hero-section";
import { NeedsBentoSection } from "@/components/home/sections/needs-bento-section";
import { ServicesCarouselSection } from "@/components/home/sections/services-carousel-section";
import { FeaturedSolutionsSection } from "@/components/home/sections/featured-solutions-section";
import { MitraSection } from "@/components/home/sections/mitra-section";
import { CaraKerjaSection } from "@/components/home/sections/cara-kerja-section";
import { WhyBidtechSection } from "@/components/home/sections/why-bidtech-section";
import { ContactSection } from "@/components/home/sections/contact-section";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";

export function HomeView() {
  return (
    <main className="landing-shell relative overflow-hidden bg-white">
      <HeroSection />
      <NeedsBentoSection />
      <ServicesCarouselSection />
      <FeaturedSolutionsSection />
      <MitraSection />
      <CaraKerjaSection />
      <WhyBidtechSection />
      <ContactSection />
      <OperationalCtaSection />
    </main>
  );
}
