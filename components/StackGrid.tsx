import { stack } from "@/lib/content";

export function StackGrid() {
  return (
    <section id="stack" data-act="3" className="sec" aria-label="Technical stack">
      <div className="shell">
        <div className="sec-head">
          <p className="eyebrow">06 / Stack</p>
          <h2 className="h2 reveal">Tools with production mileage on them.</h2>
        </div>

        <div className="stack-grid">
          {stack.map((group) => (
            <div className="stack-group reveal" key={group.group}>
              <p className="mono stack-title">{group.group}</p>
              <ul className="stack-items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
