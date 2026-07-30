"use client";

import { useEffect, useRef } from "react";
import { impact } from "@/lib/content";

/** Splits "$2M+" into prefix, numeric target, suffix so only digits animate. */
function parse(value: string) {
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return null;
  const digits = match[2];
  const target = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  return {
    prefix: match[1],
    target,
    suffix: match[3],
    grouped: digits.includes(","),
    decimals: digits.includes(".") ? digits.split(".")[1].length : 0,
  };
}

export function Impact() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(
      el.querySelectorAll<HTMLElement>("[data-count]"),
    );
    const frames: number[] = [];

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          io.unobserve(node);
          const spec = parse(node.dataset.count ?? "");
          if (!spec) continue;

          const start = performance.now();
          const duration = 1100;
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 4);
            const current = spec.target * eased;
            const shown = spec.decimals
              ? current.toFixed(spec.decimals)
              : Math.round(current).toString();
            node.textContent =
              spec.prefix +
              (spec.grouped
                ? Number(shown).toLocaleString("en-US")
                : shown) +
              spec.suffix;
            if (t < 1) frames.push(requestAnimationFrame(step));
          };
          node.textContent = spec.prefix + "0" + spec.suffix;
          frames.push(requestAnimationFrame(step));
        }
      },
      { threshold: 0.4 },
    );

    nodes.forEach((n) => io.observe(n));
    return () => {
      io.disconnect();
      frames.forEach((f) => cancelAnimationFrame(f));
    };
  }, []);

  return (
    <section
      id="impact"
      ref={root}
      data-act="3"
      className="sec"
      aria-label="Measured impact"
    >
      <div className="shell">
        <div className="sec-head">
          <p className="eyebrow">03 / Impact</p>
          <h2 className="h2 reveal">
            Every number below is attached to a system that ran in production.
          </h2>
        </div>
        <div className="impact-grid">
          {impact.map((m) => (
            <div className="impact-cell reveal" key={m.label}>
              <span className="impact-value" data-count={m.value}>
                {m.value}
              </span>
              <span className="mono impact-label">{m.label}</span>
              <span className="impact-note">{m.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
