"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { headline, heroStats, profile } from "@/lib/content";

/**
 * The entrance is pure CSS (see .js-motion rules in globals.css) so it cannot
 * be blocked by hydration or by a ScrollTrigger refresh. GSAP only owns the
 * scroll-linked departure.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(el.querySelector(".hero-inner"), {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  let fadeStep = 0;
  const fade = () => ({ animationDelay: `${0.5 + fadeStep++ * 0.06}s` });

  return (
    <section
      id="index"
      ref={root}
      data-act="1"
      className="sec hero"
      aria-label="Introduction"
    >
      <div className="shell hero-inner">
        <p className="eyebrow hero-fade" style={fade()}>
          00 / Index
        </p>

        <h1 className="display hero-head">
          {headline.map((line) => (
            <span className="mask hero-line" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="hero-meta">
          <p className="hero-fade measure hero-role" style={fade()}>
            {profile.role} I ship production platforms solo, on short timelines,
            with money attached to the outcome.
          </p>
          <div className="hero-fade hero-links" style={fade()}>
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="link" href={profile.resume}>
              Resume
            </a>
            <a
              className="link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-stats">
          {heroStats.map((s) => (
            <div className="hero-stat hero-fade" key={s.value} style={fade()}>
              <span className="hero-stat-value">{s.value}</span>
              <span className="mono hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
