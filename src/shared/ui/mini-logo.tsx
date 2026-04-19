import Image from "next/image";
import { cn } from "@/shared/lib";

interface MiniLogoProps {
  className?: string;
  variant?: "dark" | "light";
  size?: number;
}

export function MiniLogo({ className, variant = "light", size = 32 }: MiniLogoProps) {
  const src =
    variant === "light"
      ? "/icons/mini-logo-white.svg"
      : "/icons/mini-logo-black.svg";

  return (
    <Image
      src={src}
      alt="KEYFORY"
      width={size}
      height={size}
      className={cn(className)}
    />
  );
}
