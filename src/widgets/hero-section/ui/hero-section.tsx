"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/ui/shadcn/button";
import { Container } from "@/shared/ui";
import { AnimatedText } from "@/features/scroll-animation";
import { VantaBackground } from "./vanta-background";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <VantaBackground />

      <div className="absolute inset-0 -z-5 bg-gradient-to-r from-dark-900/80 via-dark-900/50 to-transparent" />

      <Container className="relative z-10 w-full">
        <motion.div style={{ opacity: textOpacity, y: textY }} className="max-w-2xl">
          <AnimatedText direction="left" delay={0.2}>
            <span className="mb-4 inline-block rounded-full bg-brand-green/20 px-4 py-1.5 text-sm font-medium text-brand-green-100 backdrop-blur-2xl">
              B2B-платформа
            </span>
          </AnimatedText>

          <AnimatedText direction="left" delay={0.4}>
            <h1 className="font-heading text-5xl leading-tight font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ваш надёжный
              <br />
              <span className="text-brand-green-200">партнёр в бизнесе</span>
            </h1>
          </AnimatedText>

          <AnimatedText direction="left" delay={0.6}>
            <p className="mt-6 max-w-xl text-lg text-white/60 sm:text-xl">
                Глобальный агрегатор: Digital keys, Gift cards, Top-ups.
                Мгновенная доставка через API. Оптовые цены
                для партнеров.
            </p>
          </AnimatedText>

          <AnimatedText direction="left" delay={0.8}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="gap-2 text-base">
                Начать сейчас
                <ArrowRight size={18} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-base text-white hover:bg-white/10"
              >
                Узнать больше
              </Button>
            </div>
          </AnimatedText>
        </motion.div>
      </Container>
    </section>
  );
}
