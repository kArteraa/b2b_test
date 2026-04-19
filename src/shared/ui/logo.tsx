import Image from "next/image";
import { cn } from "@/shared/lib";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { width: 100, height: 28 },
  md: { width: 140, height: 38 },
  lg: { width: 180, height: 48 },
};

export function Logo({ className, variant = "light", size = "md" }: LogoProps) {
  const src = variant === "light" ? "/logos/logo-white.png" : "/logos/logo-black.png";
  const { width, height } = sizeMap[size];

  return (
    <Image
      src={src}
      alt="KEYFORY"
      width={width}
      height={height}
      priority
      className={cn("h-auto w-auto", className)}
      style={{ maxWidth: width, maxHeight: height }}
    />
  );
}
