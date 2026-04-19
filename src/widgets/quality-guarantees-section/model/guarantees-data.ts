import type { LucideIcon } from "lucide-react";
import { Award, RefreshCw, HeadphonesIcon, TrendingUp } from "lucide-react";

export interface Guarantee {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const guarantees: Guarantee[] = [
  {
    icon: Award,
    title: "Гарантия качества",
    description:
      "Все услуги проходят многоуровневую проверку. Мы гарантируем соответствие заявленным стандартам.",
  },
  {
    icon: RefreshCw,
    title: "Возврат средств",
    description:
      "Полный возврат в течение 14 дней, если услуга не соответствует ожиданиям.",
  },
  {
    icon: HeadphonesIcon,
    title: "Поддержка 24/7",
    description:
      "Команда специалистов на связи круглосуточно. Среднее время ответа — 15 минут.",
  },
  {
    icon: TrendingUp,
    title: "Рост вашего бизнеса",
    description:
      "Наши партнёры в среднем увеличивают оборот на 40% в первые 6 месяцев.",
  },
];
