import { cn } from "@/lib/cn";

type BrandMarkProps = {
  tone?: "light" | "dark";
  className?: string;
};

export function BrandMark({ tone = "light", className }: BrandMarkProps) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          tone === "dark" ? "bg-ivory text-charcoal" : "bg-charcoal text-ivory",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 19.5 12 4.5l7.5 15M7.5 14.5h9"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="type-title-3">Avenir</span>
        <span
          className={cn(
            "type-caption-5",
            tone === "dark" ? "text-ivory/55" : "text-charcoal/55",
          )}
        >
          Build &amp; Design
        </span>
      </span>
    </span>
  );
}
