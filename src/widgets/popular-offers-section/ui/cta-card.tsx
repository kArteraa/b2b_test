"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/shadcn/card";
import { ROUTES } from "@/shared/config";
import { AnimatedSection } from "@/features/scroll-animation";

interface CtaCardProps {
  index: number;
}

export function CtaCard({ index }: CtaCardProps) {
  return (
    <AnimatedSection delay={index * 0.15}>
      <Card className="flex h-full flex-col items-center justify-center border-dashed border-2 border-brand-green/50! bg-gradient-to-br from-dark-700 to-dark-600 p-6 text-center transition-all duration-300 ">
        <CardContent className="flex flex-col items-center gap-4 p-0">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
            <Package size={28} />
          </div>

          <p className="font-heading text-4xl font-extrabold text-brand-green-200">
            1000+
          </p>

          <h3 className="font-heading text-lg font-bold text-white">
            Товаров в каталоге
          </h3>

          <p className="max-w-[200px] text-sm text-white/40">
            Зарегистрируйтесь, чтобы получить доступ ко всему ассортименту
          </p>

          <Link
            href={ROUTES.register}
            className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground shadow-[0_0_12px_rgba(0,162,108,0.4)] transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,162,108,0.6)] active:scale-95"
          >
            Зарегистрироваться
          </Link>
        </CardContent>
      </Card>
    </AnimatedSection>
  );
}
