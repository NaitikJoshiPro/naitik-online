"use client";

import { useEffect, useState } from "react";
import { sections } from "@/lib/sections";
import { useScrollState } from "./ScrollProvider";

function useIstClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Hud() {
  const { progress, active } = useScrollState();
  const time = useIstClock();
  const current = sections[Math.min(active, sections.length - 1)];

  return (
    <div className={`hud${active > 0 ? " is-past" : ""}`} aria-hidden="true">
      <div className="hud-row hud-top">
        <span className="mono">Naitik Joshi</span>
        <span className="mono hud-status">
          <i className="dot" />
          Available for senior engineering roles
        </span>
      </div>

      <div className="hud-rail">
        <span className="mono hud-index">
          {current.index} / {sections[sections.length - 1].index}
        </span>
        <span className="hud-track">
          <span
            className="hud-fill"
            style={{ transform: `scaleY(${progress})` }}
          />
        </span>
        <span className="mono hud-label">{current.label}</span>
      </div>

      <div className="hud-row hud-bottom">
        <span className="mono">{time ? `${time} IST` : " "}</span>
        <span className="mono hud-scrollcue">Scroll</span>
      </div>
    </div>
  );
}
