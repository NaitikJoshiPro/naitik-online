import { contactLinks, profile } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      data-act="4"
      className="sec contact"
      aria-label="Contact"
    >
      <div className="shell">
        <p className="eyebrow">07 / Contact</p>
        <h2 className="display contact-head reveal">
          Open to senior
          <br />
          engineering work.
        </h2>

        <div className="contact-grid">
          <div className="contact-terms reveal">
            <p className="measure">
              Available from August 2026 for full-time senior engineering roles
              or consulting engagements. Remote, hybrid, or relocation. Based in{" "}
              {profile.location}, working comfortably across US and EU hours.
            </p>
            <p className="mono contact-note">
              Fastest route: email with the problem, the stack, and the deadline.
            </p>
          </div>

          <ul className="contact-links reveal">
            {contactLinks.map((l) => (
              <li key={l.label}>
                <a
                  className="contact-link"
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="mono contact-link-label">{l.label}</span>
                  <span className="contact-link-value">{l.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="footer">
          <span className="mono">Naitik Joshi, {new Date().getFullYear()}</span>
          <span className="mono">Built with Next.js, GSAP, and Lenis</span>
        </footer>
      </div>
    </section>
  );
}
