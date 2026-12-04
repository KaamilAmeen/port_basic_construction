import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "outline";
  arrow?: "up-right" | "right" | "none";
  className?: string;
};

const variants = {
  primary:
    "bg-charcoal text-ivory hover:bg-charcoal/90 focus-visible:outline-charcoal",
  light:
    "bg-ivory text-charcoal hover:bg-ivory-deep focus-visible:outline-charcoal",
  outline:
    "border border-charcoal/20 text-charcoal hover:bg-charcoal/5 focus-visible:outline-charcoal",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = "up-right",
  className,
}: ButtonLinkProps) {
  const ArrowIcon = arrow === "right" ? ArrowRight : ArrowUpRight;

  return (
    <a
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-3 py-2 type-button-md transition-[background-color,color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      {arrow !== "none" ? (
        <ArrowIcon
          aria-hidden="true"
          size={18}
          weight="regular"
          className={cn(
            "shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            arrow === "right"
              ? "group-hover:translate-x-1"
              : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
          )}
        />
      ) : null}
    </a>
  );
}
