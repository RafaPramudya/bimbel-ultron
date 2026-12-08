"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpNumberProps {
  target: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}

export default function CountUpNumber({
  target,
  suffix = "",
  prefix = "",
  durationMs = 1200,
  delayMs = 0,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let rafId: number | undefined;
    let started = false;

    const startCounting = () => {
      if (started) return;
      started = true;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced || durationMs <= 0) {
        rafId = requestAnimationFrame(() => setValue(target));
        return;
      }

      const beginAnimation = () => {
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const nextValue = Math.round(eased * target);

          setValue(nextValue);

          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setValue(target);
          }
        };

        rafId = requestAnimationFrame(step);
      };

      if (delayMs > 0) {
        timeoutId = setTimeout(beginAnimation, delayMs);
      } else {
        beginAnimation();
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      startCounting();
      return () => {
        if (timeoutId) clearTimeout(timeoutId);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCounting();
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, delayMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
