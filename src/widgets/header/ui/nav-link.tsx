"use client";

import { cn } from "@/shared/lib";

interface NavLinkProps {
  label: string;
  sectionId: string;
  isActive: boolean;
  onClick: (sectionId: string) => void;
}

export function NavLink({ label, sectionId, isActive, onClick }: NavLinkProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(sectionId)}
      className={cn(
        "relative px-3 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer",
        isActive
          ? "text-brand-green-200"
          : "text-white/60 hover:text-white",
      )}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-brand-green" />
      )}
    </button>
  );
}
