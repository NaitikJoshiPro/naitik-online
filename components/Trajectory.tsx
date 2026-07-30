import { education, roles } from "@/lib/content";

export function Trajectory() {
  return (
    <section
      id="trajectory"
      data-act="3"
      className="sec"
      aria-label="Experience"
    >
      <div className="shell">
        <div className="sec-head">
          <p className="eyebrow">05 / Trajectory</p>
          <h2 className="h2 reveal">Where the work happened.</h2>
        </div>

        <ol className="roles">
          {roles.map((r) => (
            <li className="role reveal" key={r.title}>
              <div className="role-meta">
                <span className="mono">{r.period}</span>
              </div>
              <div className="role-body">
                <h3 className="h3">{r.title}</h3>
                <p className="role-org">{r.org}</p>
                <p className="mono role-sub">{r.meta}</p>
                <ul className="role-points">
                  {r.points.map((p) => (
                    <li key={p.slice(0, 30)}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          <li className="role reveal">
            <div className="role-meta">
              <span className="mono">{education.period}</span>
            </div>
            <div className="role-body">
              <h3 className="h3">{education.degree}</h3>
              <p className="role-org">{education.org}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
