"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/shadcn/button";
import { Logo } from "@/shared/ui";
import { Container } from "@/shared/ui";
import { NAV_ITEMS, ROUTES } from "@/shared/config";
import { useSmoothScroll } from "@/features/smooth-scroll";
import { useActiveSection } from "../lib/use-active-section";
import { NavLink } from "./nav-link";

export function Header() {
  const { scrollTo } = useSmoothScroll();
  const activeId = useActiveSection();
  const { scrollY } = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10,10,10,0)", "rgba(10,10,10,0.9)"],
  );
  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(0,0,0,0)", "0 1px 12px rgba(0,0,0,0.3)"],
  );

  const handleNavClick = (sectionId: string) => {
    scrollTo(sectionId);
    setMobileOpen(false);
  };

  return (
    <motion.header
      style={{ backgroundColor: headerBg, boxShadow: headerShadow }}
      className="fixed top-0 right-0 left-0 z-40 backdrop-blur-sm"
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href={ROUTES.home} className="shrink-0">
          <Logo variant="light" size="md" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.sectionId}
              label={item.label}
              sectionId={item.sectionId}
              isActive={activeId === item.sectionId}
              onClick={handleNavClick}
            />
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="text-white/70 hover:text-white" asChild>
            <Link href={ROUTES.login}>Войти</Link>
          </Button>
          <Button asChild>
            <Link href={ROUTES.register}>Регистрация</Link>
          </Button>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-white/10 bg-dark-900/95 backdrop-blur-md md:hidden"
        >
          <Container className="flex flex-col gap-2 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.sectionId}
                label={item.label}
                sectionId={item.sectionId}
                isActive={activeId === item.sectionId}
                onClick={handleNavClick}
              />
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <Button variant="ghost" className="text-white/70" asChild>
                <Link href={ROUTES.login}>Войти</Link>
              </Button>
              <Button asChild>
                <Link href={ROUTES.register}>Регистрация</Link>
              </Button>
            </div>
          </Container>
        </motion.div>
      )}
    </motion.header>
  );
}
