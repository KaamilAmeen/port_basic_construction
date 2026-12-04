"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { faqs, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-ivory-deep py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-heading" className="mt-6 max-w-sm type-heading-3">
              Questions,{"\u00A0"}answered.
            </h2>
            <p className="mt-6 max-w-sm type-body-3 text-charcoal/65">
              If something is not covered here, send a note and we will answer
              it directly.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex items-center gap-2 type-title-4 text-charcoal underline decoration-charcoal/20 underline-offset-4 transition-colors duration-300 hover:decoration-charcoal"
            >
              <span>{site.email}</span>
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                weight="regular"
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const triggerId = `faq-trigger-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div
                    key={faq.question}
                    className={cn(
                      "rounded-lg border bg-ivory transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isOpen
                        ? "border-charcoal/20"
                        : "border-charcoal/10 hover:border-charcoal/20",
                    )}
                  >
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex(isOpen ? null : index)
                        }
                        className="flex w-full items-center justify-between gap-6 px-4 py-4 text-left md:px-6"
                      >
                        <span className="type-title-3">{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            isOpen
                              ? "rotate-45 border border-transparent bg-charcoal text-ivory"
                              : "border border-charcoal/15 text-charcoal/55",
                          )}
                        >
                          <Plus size={16} weight="regular" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false} mode="wait">
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -4,
                          }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0.1 : 0.2,
                            ease,
                          }}
                          className="px-4 pb-4 md:px-6 md:pb-6"
                        >
                          <p className="max-w-2xl type-body-6 text-charcoal/65">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
