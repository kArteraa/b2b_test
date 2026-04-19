"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/shared/config";

export function useActiveSection() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(item.sectionId);
          }
        },
        { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return activeId;
}
