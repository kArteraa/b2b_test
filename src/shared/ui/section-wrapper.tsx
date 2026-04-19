import { cn } from "@/shared/lib";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("py-20 sm:py-28", className)}
    >
      {children}
    </section>
  );
}
