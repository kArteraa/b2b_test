export interface TierFeature {
  label: string;
  included: boolean;
}

export interface TierAccess {
  tier: string;
  title: string;
  description: string;
  features: TierFeature[];
  ctaLabel: string;
  highlighted: boolean;
}

export const tiersAccess: TierAccess[] = [
  {
    tier: "Tier 1",
    title: "Базовый доступ",
    description: "Базовый доступ для знакомства с платформой",
    features: [
      { label: "Catalog Preview (без цен)", included: true },
      { label: "Покупка товаров", included: false },
      { label: "API Access", included: false },
      { label: "Регистрация по Email", included: true },
    ],
    ctaLabel: "Зарегистрируйтесь бесплатно",
    highlighted: false,
  },
  {
    tier: "Tier 2",
    title: "Полный доступ",
    description: "Полный доступ к закупкам и API.",
    features: [
      { label: "Полный каталог + Оптовые цены", included: true },
      { label: "Покупка товаров", included: true },
      { label: "Full API Access + Webhooks", included: true },
      { label: "KYB Verification (Бизнес)", included: true },
    ],
    ctaLabel: "Пройдите верификацию",
    highlighted: true,
  },
];
