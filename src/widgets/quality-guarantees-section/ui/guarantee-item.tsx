"use client";

import type { LucideIcon } from "lucide-react";
import { AnimatedSection } from "@/features/scroll-animation";

interface GuaranteeItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function GuaranteeItem({
  icon: Icon,
  title,
  description,
  index,
}: GuaranteeItemProps) {
  return (
    <AnimatedSection delay={index * 0.15}>
      <div className="flex gap-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-green text-white shadow-lg shadow-brand-green/25">
          <Icon size={26} />
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-white">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-white/50">
            {description}
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
