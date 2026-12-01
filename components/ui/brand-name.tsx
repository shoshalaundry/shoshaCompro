import { cn } from "@/lib/utils";

interface BrandNameProps {
  className?: string;
  sizeClassName?: string;
  subtitleClassName?: string;
  showBr?: boolean;
}

export function BrandName({
  className,
  sizeClassName = "text-6xl",
  subtitleClassName,
  showBr = true,
}: BrandNameProps) {
  const defaultSubtitle = sizeClassName.includes("6xl")
    ? "text-2xl tracking-[0.35em]"
    : "text-[0.45em] tracking-widest";

  return (
    <span className={cn("inline-flex flex-col items-center", className)}>
      <span
        className={cn(
          "font-extrabold text-[#FF7A00] italic leading-tight",
          sizeClassName
        )}
      >
        SHO-SHA
      </span>
      {showBr && (
        <span
          className={cn(
            "text-[#0A192F] uppercase font-bold",
            subtitleClassName || defaultSubtitle
          )}
        >
          L A U N D R Y
        </span>
      )}
    </span>
  );
}
