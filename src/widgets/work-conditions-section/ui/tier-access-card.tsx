"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { Button } from "@/shared/ui/shadcn/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/ui/shadcn/card";
import { cn } from "@/shared/lib";
import { ROUTES } from "@/shared/config";
import { AnimatedSection } from "@/features/scroll-animation";
import type { TierAccess } from "../model/tiers-access-data";

interface TierAccessCardProps {
  tier: TierAccess;
  index: number;
}

export function TierAccessCard({ tier, index }: TierAccessCardProps) {
  return (
    <AnimatedSection delay={index * 0.2}>
      <Card
        className={cn(
          "relative flex h-full flex-col border-white/10 bg-dark-700 transition-all duration-300 hover:border-white/20",
          tier.highlighted && "border-brand-green-200! border-t-3  shadow-2xl shadow-brand-green/20",
        )}
      >
        {tier.highlighted && (
          <div className="absolute top-0 right-0 bg-brand-green-200 rounded-tr-[5px] rounded-bl-[10px] text-[10px] text-black font-bold uppercase py-0.75 px-2.25">
              Рекомендуем
          </div>
        )}

        <CardHeader>
          <span className={cn("mb-2 text-xs font-semibold uppercase tracking-widest text-gray-600/80",tier.highlighted && "text-brand-green-200")}>
            {tier.tier}
          </span>
          <h3 className="font-heading text-2xl font-bold text-white">
            {tier.title}
          </h3>
          <p className="mt-1 text-sm text-white/50">{tier.description}</p>
        </CardHeader>

        <CardContent className="flex-1">
          <ul className="space-y-3">
            {tier.features.map((feature) => (
              <li key={feature.label} className="flex items-center gap-3">
                {feature.included ? (
                  <Check size={16} className="shrink-0 text-brand-green" />
                ) : (
                  <X size={16} className="shrink-0 text-white/20" />
                )}
                <span
                  className={cn(
                    "text-sm",
                    feature.included ? "text-white/80" : "text-white/30",
                  )}
                >
                  {feature.label}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full cursor-pointer"
            variant={tier.highlighted ? "default" : "outline"}
            asChild
          >
            <Link href={ROUTES.register}>{tier.ctaLabel}</Link>
          </Button>
        </CardFooter>
      </Card>
    </AnimatedSection>
  );
}
