import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "type-caption-3 flex items-center gap-3",
        tone === "dark" ? "text-beige" : "text-charcoal/60",
        className,
      )}
    >
      <span aria-hidden="true" className="h-0.5 w-6 bg-current" />
      <span>{children}</span>
    </p>
  );
}
