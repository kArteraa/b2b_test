"use client";

import { useState, useMemo } from "react";
import { SectionWrapper, Container } from "@/shared/ui";
import { AnimatedText } from "@/features/scroll-animation";
import { cn } from "@/shared/lib";
import { products, categories, type ProductCategory } from "../model/products-data";
import { ProductCard } from "./product-card";
import { CtaCard } from "./cta-card";

export function PopularOffersSection() {
  const [activeTab, setActiveTab] = useState<ProductCategory>("digital-keys");

  const filtered = useMemo(
    () => products.filter((p) => p.category === activeTab),
    [activeTab],
  );

  return (
    <SectionWrapper id="offers" className="bg-dark-800">
      <Container>
        <div className="mb-12 text-center">
          <AnimatedText direction="bottom">
            <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              Популярные предложения
            </h2>
          </AnimatedText>
          <AnimatedText direction="bottom" delay={0.15}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/50">
              Ознакомьтесь с частью нашего каталога — цены доступны после регистрации
            </p>
          </AnimatedText>
        </div>

        <div className="mb-10 flex justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                activeTab === cat.id
                  ? "bg-brand-green text-white shadow-[0_0_16px_rgba(0,162,108,0.5)]"
                  : "bg-dark-600 text-white/50 hover:bg-dark-500 hover:text-white/70",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
          <CtaCard index={filtered.length} />
        </div>
      </Container>
    </SectionWrapper>
  );
}
