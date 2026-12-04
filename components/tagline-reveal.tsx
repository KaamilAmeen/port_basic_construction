"use client";

import { useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import { Eyebrow } from "@/components/ui/eyebrow";
import { tagline } from "@/lib/site";

const wordsByLine = tagline.lines.map((line) => line.split(" "));
const totalWords = wordsByLine.reduce((total, line) => total + line.length, 0);

export function TaglineReveal() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [activeCount, setActiveCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.55"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduceMotion) {
      setActiveCount(totalWords);
      return;
    }

    const next = Math.round(value * totalWords);
    setActiveCount(Math.max(0, Math.min(totalWords, next)));
  });

  let wordIndex = 0;

  return (
    <section
      ref={containerRef}
      aria-labelledby="tagline-heading"
      className="theme-dark bg-charcoal py-20 text-ivory md:py-24"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <Eyebrow tone="dark">{tagline.eyebrow}</Eyebrow>
          </div>

          <div className="lg:col-span-9">
            <h2
              id="tagline-heading"
              className="max-w-2xl type-heading-2"
              aria-label={tagline.lines.join(" ")}
            >
              {wordsByLine.map((line, lineIndex) => (
                <span key={lineIndex} className="block">
                  {line.map((word) => {
                    const index = wordIndex;
                    wordIndex += 1;
                    const isActive = reduceMotion || index < activeCount;

                    return (
                      <span
                        key={`${word}-${index}`}
                        aria-hidden="true"
                        className="inline transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ opacity: isActive ? 1 : 0.3 }}
                      >
                        {word}
                        {index === totalWords - 1 ? null : " "}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
