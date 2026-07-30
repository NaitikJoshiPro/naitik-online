# naitik.online

Design system and build specification.
Last updated: July 31, 2026.

---

## 0. Research basis

The site is built on the class of scroll-driven "layered" sites currently dominant in
award-winning web work: continuous dark to light theme inversion tied to scroll position,
pinned scenes, exploded product views, and stacked card transitions. Findings that shaped
the technical decisions:

**Native CSS scroll-driven animation (`animation-timeline: scroll() / view()`) is not
Baseline yet.** Support sits around 84 to 85 percent globally (Chrome/Edge 115+, Safari 18+,
Firefox 132+ partial, still flagged for parts of the spec). It is excellent for cheap,
one-shot reveals but cannot be the load-bearing mechanism for pinning or for interpolating
shared state such as a global theme. It is used here for reveals only, with a JS fallback.

**GSAP became 100 percent free in April 2025** after the Webflow acquisition, including all
formerly Club-only plugins (ScrollTrigger, ScrollSmoother, SplitText, Observer). ScrollTrigger
is therefore used for the load-bearing work: pinning, scrubbing, and progress mapping. No
licensing cost, commercial use covered under the standard license.

**Blend-mode inversion is the correct way to keep persistent chrome legible** across a
changing background. `mix-blend-mode: difference` on fixed UI yields automatic contrast with
no state tracking, at the cost of breaking GPU-accelerated opacity animation on that element.
So: chrome uses difference blending and never animates its opacity.

**Scrollytelling accessibility is not optional.** Parallax and pinned scrub motion is
actively harmful for vestibular disorders. WCAG requires single-direction scrolling at all
zoom levels. Every scroll-linked effect here has a `prefers-reduced-motion: reduce` path that
resolves to the final state immediately.

**Mobile requires a different build, not a scaled one.** Pinned scrub sections that read as
cinematic on a 27 inch display read as broken scroll on a phone. Pins are disabled under
900px and the same content renders as a normal stacked document.

**Pacing beats effects.** The strongest reference builds treat scroll as a single continuous
camera take with a small number of deliberate moments, not a reveal on every element. This
site has exactly four motion set pieces. Everything else is typography.

Sources consulted: MDN scroll-driven animations, Josh Comeau on scroll-driven animations,
GSAP ScrollTrigger docs, Webflow GSAP licensing announcement, Codrops scroll-driven portfolio
build notes (Apr 2026), CSS-Tricks on difference and exclusion blend modes, Pudding.cool on
responsive scrollytelling.

---

## 1. Positioning

**Who this is for:** hiring managers, founders, CTOs, and PE/consulting counterparties
evaluating Naitik Joshi for senior full-stack, AI systems, or fintech platform work at a
20 to 25 LPA FTE or an equivalent consulting rate.

**What it must communicate in 8 seconds:** ships production systems alone, at speed, with
money attached to the outcome.

**Tone:** operator, not artist. Institutional, not startup. Evidence, not adjectives.
Every claim on the page is a number, a system name, or a link.

**Explicitly out of scope:** philosophy, personal psychology, quotes, worldview, values,
relationships, trading as personal identity, compensation history, anything from the personal
context file that is not professional evidence. This is a business document that happens to
be beautifully engineered.

---

## 2. The core mechanic: a four-act theme scrub

The page is one continuous surface whose palette is interpolated from scroll position. There
are no theme toggles and no hard cuts. Every color on screen derives from six CSS custom
properties on `:root`, and those six properties are scrubbed between act palettes by a single
ScrollTrigger instance.

```
ACT I    OPS          #08090A   near black       hero, positioning, current status
ACT II   ARCHITECTURE #101215   graphite         exploded system view (the set piece)
ACT III  EVIDENCE     #F4F2ED   warm paper       impact numbers, work, experience, stack
ACT IV   CLOSE        #08090A   near black       contact
```

The arc is deliberate. Dark reads as terminal, systems, build. Light reads as document,
audit, institution. The site opens in the machine, moves into the record of what the machine
produced, and closes back in the machine. The inversion is the argument, not decoration.

Tokens:

| Token       | Act I / IV            | Act II                | Act III               |
|-------------|-----------------------|-----------------------|-----------------------|
| `--bg`      | `#08090A`             | `#101215`             | `#F4F2ED`             |
| `--fg`      | `#F2F3F5`             | `#F2F3F5`             | `#101215`             |
| `--muted`   | `#7C8288`             | `#8A9099`             | `#5F646B`             |
| `--line`    | `#1E2124`             | `#262A2F`             | `#D9D5CB`             |
| `--panel`   | `#0E1013`             | `#171A1E`             | `#EDEAE2`             |
| `--accent`  | `#4F7CFF`             | `#4F7CFF`             | `#173A6B`             |

Implementation rules:

- Every section carries `data-act="1|2|3|4"`. The scrub reads the act boundaries and
  interpolates RGB between adjacent act palettes over the transition zone (the last 55vh of
  the outgoing section, measured against a focal line at 34vh).
- No component ever hardcodes a hex value. Components read `var(--fg)`, `var(--line)`, etc.
  This is what makes the inversion free.
- Without JS, each `data-act` also applies its palette statically via CSS attribute selector.
  The site is fully legible with JS disabled, it just cuts instead of blending.
- With `prefers-reduced-motion: reduce`, the scrub is replaced by a discrete per-section
  palette swap with a 200ms transition. No continuous interpolation.

---

## 3. The four motion set pieces

Everything else on the page is static typography with a cheap fade-and-rise reveal. These are
the only places where motion does real work.

### 3.1 Hero mask lift (Act I)

Hero headline renders in three lines, each in an `overflow: hidden` mask, rising into place
with a 75ms stagger on load. The entrance is a pure CSS animation gated on a `.js-motion`
class that a synchronous inline script sets before first paint. Nothing about the first
impression depends on hydration order, on GSAP being ready, or on a ScrollTrigger refresh.

GSAP owns only the departure: on scroll the hero block translates up and fades out by the time
the section leaves. No pin.

### 3.2 Exploded system view (Act II), the set piece

A pinned scene, roughly 300vh of scroll mapped to one screen. The subject is VendorLogic, the
platform currently being built solo. Seven architectural layers render as stacked isometric
planes.

State A (scroll 0): all seven planes collapsed to a single flush stack, isometric, reading as
one solid object labeled VENDORLOGIC.

State B (scroll 1): the planes have separated along a diagonal into an exploded technical
diagram, each with a flat call-out label joined by a hairline leader. Labels stay unrotated
and fade in only as the stack separates, since they are unreadable while it is flush.

Projection is orthographic isometric (`rotateX(58deg) rotateZ(-42deg)` with no `perspective`),
so there is no 3D compositing cost. Separation is a plain 2D translate on an unrotated wrapper,
which keeps each label perfectly aligned to its plane by construction.

Layers, bottom to top:

1. `INFRA`: Vercel Edge, CSP nonce middleware, Upstash Redis, pgbouncer pooling
2. `DATA`: Supabase Postgres, Prisma 6, append-only AuditEvent log
3. `IDENTITY`: Auth.js v5, JWT sessions, Redis-backed revocation
4. `ACCESS`: 10-role RBAC, per-user overrides, dual-mode workspace via signed cookie overlay
5. `TRUST`: KYC/KYB provider boundary, disposable domain detection, velocity analysis
6. `DECISION`: deterministic credit scoring, no LLM inference dependency
7. `ASSISTANT`: role-scoped AI on CopilotKit and Claude, cost-accounted rate limiting,
   strict tenant isolation

Scrub also drives the layer list on the right, where the layer currently crossing the focal
plane is the only one at full opacity and the only one showing its detail paragraph. The
detail expands with a `grid-template-rows: 0fr` to `1fr` transition, so there is no height
measurement and no layout jump.

Under 900px: no pin, no 3D. The seven layers render as a plain numbered list with the same
copy. This is the responsive alternative, not a degraded one.

### 3.3 Impact counters (Act III entry)

The theme has just flipped to paper. Numbers count up on entry, once, never on re-entry.
`$2M+`, `86,000+`, `15,000+ / month`, `40,000 lines`, `99.7%`, `60%`, `75%`, `90%`.
Reduced motion renders final values immediately.

### 3.4 Stacked work cards (Act III)

Nine project cards stack. The stacking itself is `position: sticky` at a shared offset, not a
pin, so it costs nothing and needs no scroll-length arithmetic. ScrollTrigger only adds the
recede on the card being covered.

The card panel stays fully opaque and only scales to 0.95. Its content is what fades, and only
in the last stretch once the incoming card already covers most of it. Fading the whole panel
lets the text of every card underneath bleed through the stack, which reads as a bug rather
than as depth. Under 900px the sticky rule is dropped and it becomes a plain vertical list.

---

## 4. Persistent chrome

A fixed HUD that never re-renders across the theme change, using `mix-blend-mode: difference`
with white content so it inverts automatically against any background.

- Top left: `NAITIK JOSHI` wordmark, monospace, letterspaced.
- Top right: availability status dot plus `AVAILABLE FOR SENIOR ENGINEERING ROLES`.
- Right edge: vertical progress rail with act ticks and the current section index (`03 / 07`).
- Bottom left: local time in IST, live.

The HUD never animates opacity (difference blending breaks GPU opacity animation). It only
translates or changes text content.

---

## 4b. Cameo colour

The four-act palette is monochrome by construction. Colour enters as a separate, deliberately
thin layer: one cool-to-warm spectrum of seven hues (`--l1` through `--l7`), calibrated twice,
once for the dark acts and once for the paper act, so contrast holds on both.

Rules:

- Colour never touches body text, headings, or backgrounds. It appears only on markers:
  chapter squares, layer indices, metric ticks, bullet ticks, focus bars, hover states.
- Each section owns one hue, assigned by position. Each work card, metric cell, and stack
  group owns one. The result is a spectrum that walks down the page rather than a set of
  unrelated accents.
- The only motion the colour system is allowed is the metric tick drawing itself in.
- The status dot is the single piece of chrome with colour, and it only ever renders over the
  near-black hero where difference blending leaves it intact.

### The sensor stack

The exploded view borrows its surface language from a CMOS image sensor cross-section, which
is what an exploded plane stack already looks like. Faces are assigned by depth, not by
meaning:

- Frontmost plane: a Bayer RGGB colour filter array, the face you see while the stack is
  flush. Hot cells are picked by a fixed hash rather than by random so server and client
  render the same grid. A slow readout band sweeps it, disabled under reduced motion.
- Middle planes: a fine pixel grid.
- Base planes: sparse metal routing.

Each plane's border and tint come from its own hue, so the collapsed stack reads as a die with
a spectrum of layer edges, and the exploded state reads as a labelled process diagram.

---

## 5. Typography

Two families, self hosted at build time via `next/font/google`.

- **Display and body:** Inter Tight. Headlines at `clamp(2.6rem, 7vw, 7.5rem)`,
  `letter-spacing: -0.035em`, `line-height: 0.92`, weight 600. Body at 16 to 18px,
  `line-height: 1.55`, weight 400, max measure 68 characters.
- **Data and labels:** JetBrains Mono. All caps, 11 to 12px, `letter-spacing: 0.14em`, used
  for section indices, metric labels, layer names, stack chips, and timestamps. Every
  monospace string on the page is data or a label, never prose.

The tension between a tight grotesk and a technical mono is the entire visual identity. No
third family, no decorative type, no serif.

---

## 6. Layout

- 12 column grid, `max-width: 1440px`, 32px gutter desktop, 20px mobile.
- Section vertical rhythm: 18vh top and bottom padding, minimum 88px.
- Every section opens with a monospace eyebrow: `02 / ARCHITECTURE`.
- Hairline rules (`1px solid var(--line)`) are the only decoration. No shadows, no gradients,
  no glassmorphism, no rounded cards beyond 4px.
- Content sits on the grid asymmetrically: labels in columns 1 to 3, content in 4 to 12. This
  reads as a spec sheet, which is the intent.

---

## 7. Content model

| # | Section     | Act | Purpose |
|---|-------------|-----|---------|
| 00| Hero        | I   | Name, positioning, current engagement, three headline numbers |
| 01| Now         | I   | What he is building right now, and the notice period fact |
| 02| Architecture| II  | Exploded VendorLogic system view |
| 03| Impact      | III | Eight attributable numbers with source context |
| 04| Work        | III | Stacked cards: ORION, Whale Wallet, Life OS, RAG pipeline, LLaMA/diffusion, NSHELL, Trading Zettelkasten, n8n suite, Spidey |
| 05| Trajectory  | III | DeltaWash, Etech, Five Percent Online, education |
| 06| Stack       | III | Grouped capability grid |
| 07| Contact     | IV  | Email, GitHub, LinkedIn, resume PDF, availability terms |

Every project card carries: name, one-line what it is, stack chips, hard numbers where they
exist, and live/repo links. No card ships without at least one link or one number.

---

## 8. Copy rules

1. **No em dashes anywhere.** Use a period, a comma, or a colon. This applies to code
   comments, metadata, and the README as well.
2. No philosophy, no quotes, no personality framing, no self-description as an archetype.
3. No adjectives that cannot be verified. "Recovered $2M+ across 86,000+ cases" not
   "delivered transformative impact."
4. Sentence case for headlines, all caps for monospace labels only.
5. First person is used sparingly and only in the Now section. Everything else is declarative.
6. Numbers are always concrete and always sourced to a system or an engagement.
7. Never claim depth that would collapse in an interview. Distributed training, LangGraph in
   production, and Qdrant/Weaviate/FAISS at scale are deliberately absent.

---

## 9. Technical build

```
Next.js 16 (App Router)  static-friendly, single route
React 19
TypeScript strict
Tailwind CSS v4          @theme tokens mapped to the CSS custom properties
GSAP 3.15 + ScrollTrigger
Lenis 1.3                smooth scroll, synced to ScrollTrigger via its raf loop
next/font/google         Inter Tight + JetBrains Mono, self hosted at build
```

Rules:

- One route (`/`). No client-side routing, no CMS, no data fetching.
- All GSAP work lives inside `useGSAP`-equivalent effects with `gsap.context()` scoping and
  explicit `revert()` cleanup, so React 19 strict mode double-invocation cannot leak triggers.
- `ScrollTrigger.matchMedia` style gating via `gsap.matchMedia()`: desktop gets pins,
  `(max-width: 900px)` gets none, `(prefers-reduced-motion: reduce)` gets none.
- No WebGL, no video, no external images. The page ships as text, CSS, and about 60KB of
  animation library. Target: LCP under 1.5s, CLS 0, Lighthouse performance 95+.
- Deployed on Vercel, custom domain naitik.online. No environment variables, no server
  runtime required.

---

## 10. Accessibility

- Full keyboard traversal, visible focus rings using `--accent`.
- Every pinned section is reachable and readable without scrolling side effects at 200 percent
  zoom.
- `prefers-reduced-motion: reduce` disables Lenis, all pins, all scrubs, all counters, and all
  reveals. The page becomes a clean static document with per-section theme swaps.
- Color pairs are checked for WCAG AA at every act: `--fg` on `--bg` clears 12:1 in Acts I,
  II, and IV and 14:1 in Act III. `--muted` clears 4.5:1 in every act.
- Semantic landmarks, one `h1`, ordered heading levels, real links, no divs as buttons.
