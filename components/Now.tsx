import { nowCopy, nowFacts } from "@/lib/content";

export function Now() {
  return (
    <section id="now" data-act="1" className="sec" aria-label="Current work">
      <div className="shell split">
        <div className="split-label">
          <p className="eyebrow">01 / Now</p>
        </div>
        <div className="split-body">
          {nowCopy.map((p) => (
            <p key={p.slice(0, 24)} className="lede measure reveal">
              {p}
            </p>
          ))}
          <dl className="facts">
            {nowFacts.map((f) => (
              <div className="fact reveal" key={f.k}>
                <dt className="mono">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
