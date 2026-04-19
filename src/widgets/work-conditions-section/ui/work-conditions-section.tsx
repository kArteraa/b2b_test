"use client";

import { SectionWrapper, Container } from "@/shared/ui";
import { AnimatedText } from "@/features/scroll-animation";
import { tiersAccess } from "../model/tiers-access-data";
import { TierAccessCard } from "./tier-access-card";

export function WorkConditionsSection() {
  return (
    <SectionWrapper id="conditions" className="bg-dark-900">
      <Container>
        <div className="mb-16 text-center">
          <AnimatedText direction="bottom">
            <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              Уровни доступа
            </h2>
          </AnimatedText>
          <AnimatedText direction="bottom" delay={0.15}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/50">
                Мы разделяем доступы на <span className="text-brand-green-200">два уровня</span>, чтобы гарантировать безопасность и лучшие
                цены для проверенных партнеров.
            </p>
          </AnimatedText>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
          {tiersAccess.map((tier, i) => (
            <TierAccessCard key={tier.tier} tier={tier} index={i} />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
