"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/content";

export function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Sticky stacking is pure CSS. This only adds the recede on the card
    // being covered, which is the part that sells the depth.
    mm.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card", el);
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          // The panel stays opaque and only recedes. The content fades, so a
          // covered card reads as a blank plate rather than bleeding text
          // through the card in front of it.
          gsap.to(card.querySelector(".work-card-inner"), {
            scale: 0.95,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top+=14vh",
              scrub: true,
            },
          });

          // Content only drops out in the last stretch, once the incoming card
          // already covers most of it. Fading earlier looks like a bug.
          gsap.to(card.querySelector(".work-card-content"), {
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 55%",
              end: "top top+=16vh",
              scrub: true,
            },
          });
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={root}
      data-act="3"
      className="sec work"
      aria-label="Selected work"
    >
      <div className="shell">
        <div className="sec-head">
          <p className="eyebrow">04 / Work</p>
          <h2 className="h2 reveal">
            Nine systems. Shipped, deployed, or published.
          </h2>
        </div>
      </div>

      <div className="shell work-stack">
        {projects.map((p, i) => (
          <article className="work-card" key={p.name} style={{ zIndex: i + 1 }}>
            <div className="work-card-inner">
              <div className="work-card-content">
              <div className="work-card-top">
                <span className="mono">{p.index}</span>
                <span className="mono">{p.kind}</span>
              </div>
              <h3 className="h3 work-name">{p.name}</h3>
              <p className="measure work-summary">{p.summary}</p>
              <ul className="work-points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="work-card-bottom">
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {p.links.length > 0 && (
                  <div className="work-links">
                    {p.links.map((l) => (
                      <a
                        className="link"
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
