"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { systemLayers } from "@/lib/content";
import { bayerCells, faces } from "@/lib/die";

const COUNT = systemLayers.length;
const cells = bayerCells();

export function ExplodedSystem() {
  const root = useRef<HTMLElement>(null);
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const wraps = gsap.utils.toArray<HTMLElement>(".plane-wrap", el);
        const spread = 72;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el.querySelector(".exp-track"),
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              setFocus(
                Math.min(COUNT - 1, Math.floor(self.progress * COUNT * 0.999)),
              );
            },
          },
        });

        wraps.forEach((wrap, i) => {
          const offset = i - (COUNT - 1) / 2;
          gsap.set(wrap, { y: offset * 3, x: 0 });
          tl.to(wrap, { y: -offset * spread, x: offset * 24, ease: "none" }, 0);
        });

        // Tags are unreadable while the stack is flush, so they resolve only
        // as the planes separate.
        tl.to(
          gsap.utils.toArray<HTMLElement>(".plane-tag", el),
          { opacity: 1, ease: "none", duration: 0.2 },
          0,
        );

        tl.fromTo(
          el.querySelector(".exp-scene"),
          { scale: 1.05, rotate: 0 },
          { scale: 0.9, rotate: -1.5, ease: "none" },
          0,
        );

        return () => {
          gsap.set(wraps, { clearProps: "transform" });
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="architecture"
      ref={root}
      data-act="2"
      className="sec exp"
      aria-label="System architecture"
    >
      <div className="shell exp-head">
        <p className="eyebrow">02 / Architecture</p>
        <h2 className="h2 reveal">VendorLogic, taken apart.</h2>
        <p className="measure exp-lede reveal">
          A multi-tenant B2B trade-credit platform, built solo on a founding
          pilot contract. Seven layers, each with its own failure mode. Credit
          decisions are deterministic by design, so the product does not depend
          on model availability.
        </p>
      </div>

      <div className="exp-track">
        <div className="exp-sticky">
          <div className="shell exp-grid">
            <div className="exp-stage" aria-hidden="true">
              <div className="exp-scene">
                {systemLayers.map((layer, i) => (
                  <div
                    className="plane-wrap"
                    key={layer.id}
                    style={
                      {
                        zIndex: COUNT - i,
                        "--layer": `var(--l${i + 1})`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="plane" data-face={faces[i]}>
                      {faces[i] === "mosaic" && (
                        <div className="die">
                          {cells.map((c) => (
                            <i
                              key={c.key}
                              data-tone={c.tone}
                              data-hot={c.hot ? "" : undefined}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="plane-tag">
                      <span className="mono plane-id">{layer.id}</span>
                      <span className="plane-name">{layer.name}</span>
                      <i className="plane-leader" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ol className="exp-legend">
              {systemLayers.map((layer, i) => (
                <li
                  className={`exp-legend-item${i === focus ? " is-focus" : ""}`}
                  key={layer.id}
                  style={{ "--layer": `var(--l${i + 1})` } as React.CSSProperties}
                >
                  <span className="mono exp-legend-id">{layer.id}</span>
                  <div className="exp-legend-body">
                    <p className="exp-legend-name">{layer.name}</p>
                    <p className="exp-legend-line">{layer.line}</p>
                    <div className="exp-detail-wrap">
                      <p className="exp-detail">{layer.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
