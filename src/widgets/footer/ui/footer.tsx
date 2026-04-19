"use client";

import { Container, Logo } from "@/shared/ui";
import { NAV_ITEMS } from "@/shared/config";
import { useSmoothScroll } from "@/features/smooth-scroll";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-white/5 bg-dark-900 py-12">
      <Container>
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <Logo variant="light" size="sm" />

          <nav className="flex flex-wrap justify-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollTo(item.sectionId)}
                className="text-sm text-white/40 transition-colors hover:text-brand-green-200"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-white/5 pt-8 text-center text-sm text-white/30">
          &copy; {new Date().getFullYear()} KEYFORY. Все права защищены.
        </div>
      </Container>
    </footer>
  );
}
