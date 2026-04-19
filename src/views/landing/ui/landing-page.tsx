"use client";

import { Header } from "@/widgets/header";
import { HeroSection } from "@/widgets/hero-section";
import { PopularOffersSection } from "@/widgets/popular-offers-section";
import { WorkConditionsSection } from "@/widgets/work-conditions-section";
import { QualityGuaranteesSection } from "@/widgets/quality-guarantees-section";
import { Footer } from "@/widgets/footer";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PopularOffersSection />
        <WorkConditionsSection />
        <QualityGuaranteesSection />
      </main>
      <Footer />
    </>
  );
}
