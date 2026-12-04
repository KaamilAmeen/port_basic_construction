"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

import { BrandMark } from "@/components/ui/brand-mark";
import { cn } from "@/lib/cn";
import { navItems, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduceMotion = useReducedMotion() ?? false;
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFirstLink = window.requestAnimationFrame(() => {
      const firstLink = panelRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      firstLink?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const panelFocusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((element) => element.offsetParent !== null);

      const focusable = toggleRef.current
        ? [toggleRef.current, ...panelFocusable]
        : panelFocusable;

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFirstLink);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell flex justify-center pt-4">
        <div className="flex w-full items-center justify-between gap-3 rounded-full border border-charcoal/10 bg-ivory/85 px-2 py-2 shadow-lg shadow-charcoal/5 backdrop-blur-xl lg:w-auto lg:justify-start lg:gap-6 lg:px-3">
          <a
            href="/"
            aria-label={`${site.name}, back to top`}
            className="rounded-full px-2 py-1"
          >
            <BrandMark />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full px-3 py-2 type-title-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "bg-charcoal text-ivory"
                      : "text-charcoal/70 hover:bg-charcoal/5 hover:text-charcoal",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="group hidden min-h-10 items-center gap-2 rounded-full bg-charcoal px-3 py-2 type-button-sm text-ivory transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-charcoal/90 active:scale-[0.98] lg:inline-flex"
          >
            <span>Request a consultation</span>
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              weight="regular"
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors duration-300 hover:bg-charcoal/5 lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-4 w-4">
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open && "translate-y-0 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-0.5 w-4 translate-y-1 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open && "translate-y-0 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.3, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ivory/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="shell flex min-h-dvh flex-col pb-10 pt-24">
              <motion.nav
                aria-label="Mobile"
                className="flex flex-col"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: reduceMotion ? 0 : 0.05,
                      delayChildren: reduceMotion ? 0 : 0.05,
                    },
                  },
                }}
              >
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    variants={{
                      hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease },
                      },
                    }}
                    className="group flex items-center justify-between gap-6 border-b border-charcoal/10 py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="type-caption-4 text-charcoal/40">
                        0{index + 1}
                      </span>
                      <span className="type-heading-5 text-charcoal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={20}
                      weight="regular"
                      className="text-charcoal/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </motion.a>
                ))}
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.25, ease }}
                className="mt-auto pt-10"
              >
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-3 py-2 type-button-md text-ivory transition-colors duration-300 hover:bg-charcoal/90"
                >
                  <span>Request a consultation</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    weight="regular"
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <p className="mt-6 type-caption-2 text-charcoal/60">
                  {site.location}
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 inline-block type-title-4 text-charcoal underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
