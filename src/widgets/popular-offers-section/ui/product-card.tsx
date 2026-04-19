"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/shared/ui/shadcn/card";
import { ROUTES } from "@/shared/config";
import { AnimatedSection } from "@/features/scroll-animation";
import type { Product } from "../model/products-data";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <AnimatedSection delay={index * 0.15}>
      <Card className="flex h-full flex-col border-white/10 bg-dark-700 transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-brand-green/5">
        <div className="flex items-center justify-center overflow-hidden rounded-t-lg bg-dark-600 p-6">
          <Image
            src={product.image}
            alt={product.name}
            width={120}
            height={120}
            className="h-24 w-24 object-contain"
          />
        </div>

        <CardContent className="flex flex-1 flex-col gap-3 pt-4">
          <h3 className="font-heading text-sm font-bold leading-tight text-white">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <MapPin size={12} />
            {product.region}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-brand-green-200">$</span>
            <span className="select-none text-sm font-semibold text-brand-green-200 blur-sm">
              Цена скрыта
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            <span className="text-xs text-brand-green-200">В наличии</span>
          </div>
        </CardContent>

        <CardFooter>
          <Link
            href={ROUTES.register}
            className="w-full text-center text-sm  transition-colors hover:text-brand-green-100"
          >
            Подробнее
          </Link>
        </CardFooter>
      </Card>
    </AnimatedSection>
  );
}
