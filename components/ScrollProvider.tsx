"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { paintTheme } from "@/lib/theme";
import { sections } from "@/lib/sections";

type ScrollState = {
  progress: number;
  active: number;
};

const ScrollContext = createContext<ScrollState>({ progress: 0, active: 0 });

export function useScrollState() {
  return useContext(ScrollContext);
}

type Measured = {
  el: HTMLElement;
  act: number;
  top: number;
  bottom: number;
};

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ScrollState>({ progress: 0, active: 0 });
  const activeRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    gsap.registerPlugin(ScrollTrigger);

    // Reveals run in both motion modes. The reduced-motion stylesheet pins
    // them to their resolved state, so this is a no-op there.
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    revealTargets.forEach((t) => io.observe(t));

    let measured: Measured[] = [];

    const measure = () => {
      const y = window.scrollY;
      measured = Array.from(
        document.querySelectorAll<HTMLElement>("[data-act]"),
      ).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          act: Number(el.dataset.act ?? 1),
          top: rect.top + y,
          bottom: rect.bottom + y,
        };
      });
    };

    /** Index of the section under the focal line, plus page progress. */
    const locate = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const focal = y + vh * 0.34;
      let i = measured.findIndex((m) => focal >= m.top && focal < m.bottom);
      if (i === -1) i = focal < (measured[0]?.top ?? 0) ? 0 : measured.length - 1;
      const max = document.documentElement.scrollHeight - vh;
      return {
        i,
        focal,
        vh,
        progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0,
      };
    };

    const publish = (index: number, progress: number) => {
      const activeIndex = Math.min(index, sections.length - 1);
      if (activeIndex !== activeRef.current) {
        activeRef.current = activeIndex;
        setState({ progress, active: activeIndex });
      } else {
        setState((prev) =>
          Math.abs(prev.progress - progress) > 0.002
            ? { progress, active: activeIndex }
            : prev,
        );
      }
    };

    if (reduced) {
      // No smooth scroll and no theme scrub. Sections paint themselves from
      // CSS, but the rail still needs to know where the reader is.
      const onScroll = () => {
        if (!measured.length) return;
        const { i, progress } = locate();
        publish(i, progress);
      };
      const onResizeReduced = () => {
        measure();
        onScroll();
      };
      measure();
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResizeReduced);
      return () => {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResizeReduced);
      };
    }

    root.classList.add("scrub-live");

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    let themeMeta: HTMLMetaElement | null = document.querySelector(
      'meta[name="theme-color"]',
    );
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }

    const paint = () => {
      if (!measured.length) return;
      const { i, focal, vh, progress } = locate();
      const zone = vh * 0.55;
      const current = measured[i];
      const next = measured[i + 1];
      let t = 0;
      let toAct = current.act;

      if (next && next.act !== current.act) {
        const start = current.bottom - zone;
        if (focal > start) {
          t = Math.min(1, Math.max(0, (focal - start) / zone));
          toAct = next.act;
        }
      }

      const bg = paintTheme(root, current.act, toAct, t);
      if (themeMeta) themeMeta.content = bg;
      publish(i, progress);
    };

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: paint,
      onRefresh: () => {
        measure();
        paint();
      },
    });

    measure();
    paint();

    // Fonts settle after first paint and change section heights.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const onResize = () => {
      measure();
      paint();
    };
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      st.kill();
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(raf);
      lenis.destroy();
      root.classList.remove("scrub-live");
    };
  }, []);

  return (
    <ScrollContext.Provider value={state}>{children}</ScrollContext.Provider>
  );
}
