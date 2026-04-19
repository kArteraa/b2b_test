"use client";

import { SectionWrapper, Container } from "@/shared/ui";
import { AnimatedText } from "@/features/scroll-animation";
import { guarantees } from "../model/guarantees-data";
import { GuaranteeItem } from "./guarantee-item";

export function QualityGuaranteesSection() {
  return (
    <SectionWrapper id="guarantees" className="bg-dark-800">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <AnimatedText direction="left">
              <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
                Почему выбирают
                <span className="text-brand-green-200"> нас</span>
              </h2>
            </AnimatedText>
            <AnimatedText direction="left" delay={0.15}>
              <p className="mt-4 max-w-lg text-lg text-white/50">
                Мы ценим доверие каждого клиента и подкрепляем его реальными
                гарантиями
              </p>
            </AnimatedText>
          </div>

          <div className="space-y-8">
            {guarantees.map((guarantee, i) => (
              <GuaranteeItem
                key={guarantee.title}
                icon={guarantee.icon}
                title={guarantee.title}
                description={guarantee.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
