import { createFileRoute } from "@tanstack/react-router";
import heroLagos from "@/assets/hero-lagos.jpg";
import textureClay from "@/assets/texture-clay.jpg";
import point2 from "@/assets/point2-product.jpg";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Padding Technologies — The Transformation Firm" },
      {
        name: "description",
        content:
          "Padding Technologies is the transformation partner for ambitious African businesses — combining management consulting rigour, platform engineering depth, and venture-building capability into one firm.",
      },
      { property: "og:title", content: "Padding Technologies — The Transformation Firm" },
      {
        property: "og:description",
        content:
          "Combining management consulting rigour, platform engineering depth, and venture-building capability. We are building The Accenture for Africa.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPage,
});

const PRACTICES = [
  {
    no: "01",
    title: "Digital Transformation Consulting",
    body: "We rebuild the operating architecture of African businesses — from readiness assessment through enterprise-wide adoption.",
    items: ["Digital Readiness", "Enterprise Programmes", "Change & Adoption"],
  },
  {
    no: "02",
    title: "Platform Engineering & Product Development",
    body: "Platforms built to survive scale. Architecture, full-stack engineering, and the integration systems that hold it all together.",
    items: ["Platform Architecture", "Full-Stack Engineering", "API & Integrations"],
  },
  {
    no: "03",
    title: "AI-Integrated Business Solutions",
    body: "Applied intelligence, not press releases. Roadmaps, automation, and data infrastructure that compound in value.",
    items: ["AI Strategy", "Intelligent Automation", "Data Infrastructure"],
  },
  {
    no: "04",
    title: "Operational & Technology Management",
    body: "We don't just advise — we operate. Fractional leadership, governance, and the discipline of running well.",
    items: ["Fractional CTO / CIO", "Tech Governance", "Vendor Management"],
  },
  {
    no: "05",
    title: "Venture Building & Product-Led Growth",
    body: "From thesis to traction. We build, back, and operate ventures across mobility, fintech, proptech, and logistics.",
    items: ["Startup Studio", "PLG Consulting", "Go-to-Market"],
  },
];

const METRICS = [
  { v: "₦2.4B+", l: "Transaction volume on platforms we've built" },
  { v: "38%", l: "Average operating-cost reduction across engagements" },
  { v: "6 mo.", l: "Median time from kickoff to platform live" },
  { v: "4", l: "Sectors with measurable delivery — Fintech, Proptech, Mobility, Logistics" },
];

const PERSPECTIVES = [
  {
    tag: "Perspective",
    date: "April 2026",
    title: "Why Africa will not skip the consulting era",
    excerpt:
      "The continent's enterprises do not need more software. They need partners who can architect the operating model around it.",
  },
  {
    tag: "Research",
    date: "March 2026",
    title: "The unbundling of Lagos fintech",
    excerpt:
      "Vertical platforms are quietly replacing horizontal aggregators. A reading of the next five years.",
  },
  {
    tag: "Founder Dispatch",
    date: "February 2026",
    title: "On building from Lagos, for the world",
    excerpt:
      "African origin is not a qualifier. It is the competitive advantage, and the moral position.",
  },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* HERO — split: bold statement left, plain-English explainer right */}
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src={heroLagos}
            alt="Lagos skyline at dusk"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/75 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-background/70" />
        </div>

        <div className="relative mx-auto max-w-[1400px] w-full px-6 lg:px-10 pt-36 lg:pt-44 pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* LEFT — the statement */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-eyebrow">
                <span className="inline-block w-6 h-px bg-primary" />
                <span>Padding Technologies — Lagos, est. 2026</span>
              </div>

              <h1 className="text-display mt-6 text-[44px] sm:text-[64px] lg:text-[96px] font-medium leading-[0.95] tracking-tight">
                We rebuild
                <br />
                African business,
                <br />
                <span className="text-primary italic font-light">end&nbsp;to&nbsp;end.</span>
              </h1>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-primary/90 transition-all hover:translate-x-0.5"
                >
                  Request a Briefing
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="#what-we-do"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-sm font-medium rounded-sm hover:border-foreground transition-colors"
                >
                  See what we do
                </a>
              </div>
            </div>

            {/* RIGHT — what we actually do, in plain English */}
            <div className="lg:col-span-5 lg:pt-6">
              <span className="inline-block w-10 h-px bg-primary mb-5" />
              <p className="text-display text-2xl lg:text-3xl font-medium leading-tight">
                A digital management consulting firm — built for Africa.
              </p>
              <p className="mt-5 text-base lg:text-lg text-foreground/80 leading-relaxed">
                We help ambitious companies move from strategy to working software.
                Management consulting, platform engineering, applied AI and
                venture-building — under one roof, on one team, in one engagement.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                {[
                  ["Headquarters", "Ologolo, Lekki — Lagos"],
                  ["Stage", "Foundation Phase, 2026"],
                  ["Practices", "5 — Consulting to Ventures"],
                  ["Flagship", "Point2 / Atlas — Mobility"],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-border/60 pt-3">
                    <p className="text-eyebrow">{k}</p>
                    <p className="mt-1.5 text-sm text-foreground/90">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* WHAT WE DO — scannable row, immediately below the fold */}
        <div id="what-we-do" className="relative border-t border-border bg-background/80 backdrop-blur-sm">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10 lg:py-14">
            <div className="flex items-end justify-between mb-8 gap-6">
              <p className="text-eyebrow">What we do — at a glance</p>
              <a href="#practice" className="hidden sm:inline text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-primary">
                Full practice →
              </a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border">
              {[
                ["Consult", "Diagnose the business. Design the operating model."],
                ["Build", "Engineer the platforms, products and integrations."],
                ["Automate", "Apply AI and data where it compounds value."],
                ["Operate", "Run it with you — fractional leadership and governance."],
              ].map(([k, v], i) => (
                <a
                  href="#practice"
                  key={k}
                  className="group bg-background p-6 lg:p-7 hover:bg-card/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
                    <span className="text-muted-foreground group-hover:text-primary transition-colors" aria-hidden>→</span>
                  </div>
                  <p className="text-display mt-4 text-xl lg:text-2xl font-medium">{k}</p>
                  <p className="mt-2 text-sm text-foreground/70 leading-snug">{v}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POSITIONING STATEMENT */}
      <section className="relative py-28 lg:py-40 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3">
            <p className="text-eyebrow">§ 01 — Position</p>
          </div>
          <div className="lg:col-span-9">
            <p className="text-display text-3xl lg:text-5xl font-light leading-[1.12] text-foreground">
              We don't offer{" "}
              <span className="text-muted-foreground line-through">services</span>.{" "}
              We rebuild the operating architecture of African businesses — and we{" "}
              <span className="text-primary italic">stay long enough</span> to make it stick.
            </p>
            <p className="mt-10 max-w-2xl text-base text-muted-foreground leading-relaxed">
              Most firms either advise or build. We do both, in the same engagement, with
              the same team. That is the difference between a strategy slide and a system
              that compounds.
            </p>
          </div>
        </div>
      </section>

      {/* PRACTICE */}
      <section id="practice" className="relative border-t border-border bg-card/40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-10 mb-16 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-eyebrow">§ 02 — Practice</p>
              <h2 className="text-display mt-4 text-4xl lg:text-6xl font-medium">
                Five practices.
                <br />
                <span className="text-muted-foreground">One transformation thesis.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <p className="text-base lg:text-lg text-foreground/80 leading-relaxed">
                Padding operates as a single, integrated practice — strategy, engineering,
                applied AI, operations, and venture building under one roof. We diagnose
                the business, architect the platform, build the product, and stay on to
                run it. Each discipline below is a doorway into the same transformation
                engagement, not a standalone service line.
              </p>
              <a
                href="#"
                className="text-sm text-foreground/80 hover:text-primary underline underline-offset-4 decoration-border hover:decoration-primary self-start"
              >
                View all practice briefings →
              </a>
            </div>
          </div>

          <div className="border-t border-border">
            {PRACTICES.map((p) => (
              <article
                key={p.no}
                className="group grid grid-cols-12 gap-6 py-10 border-b border-border hover:bg-background/40 transition-colors px-2 -mx-2"
              >
                <div className="col-span-2 lg:col-span-1">
                  <span className="font-mono text-xs text-primary">{p.no}</span>
                </div>
                <div className="col-span-10 lg:col-span-5">
                  <h3 className="text-display text-2xl lg:text-3xl font-medium leading-tight">
                    {p.title}
                  </h3>
                </div>
                <div className="col-span-12 lg:col-span-4 text-sm text-foreground/75 leading-relaxed">
                  {p.body}
                </div>
                <div className="col-span-12 lg:col-span-2 flex flex-col gap-1.5">
                  {p.items.map((i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground"
                    >
                      → {i}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FLAGSHIP — POINT2 */}
      <section className="relative border-t border-border overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-eyebrow">§ 03 — Flagship Venture</p>
            <h2 className="text-display mt-4 text-4xl lg:text-6xl font-medium">
              Point2 <span className="text-muted-foreground">/</span>{" "}
              <span className="italic font-light text-primary">Atlas</span>
            </h2>
            <p className="mt-6 text-lg text-foreground/85 leading-relaxed max-w-xl">
              A mobility platform built for Lagos density, then engineered to travel.
              Operator-first, driver-first, city-first.
            </p>
            <p className="mt-4 text-sm text-muted-foreground max-w-xl leading-relaxed">
              We don't just consult on ventures — we build and operate them. Point2 is
              proof: from blank repo to live operations, owned by Padding, accountable to
              the streets it serves.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                ["1", "City — Lagos"],
                ["12", "City roadmap — 2030"],
                ["100%", "Padding-built"],
              ].map(([v, l]) => (
                <div key={l} className="border-t border-border pt-3">
                  <p className="text-display text-2xl text-primary">{v}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-background text-sm font-medium rounded-sm hover:bg-foreground/90"
              >
                See Point2 / Atlas →
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-3 border border-border text-sm font-medium rounded-sm hover:border-foreground"
              >
                Register as Operator
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden rounded-sm border border-border">
              <img
                src={point2}
                alt="Point2 mobility app in a Lagos taxi at night"
                width={1400}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-paper/80">
                <span>Lagos · live</span>
                <span>v1.0 / atlas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section
        className="relative border-t border-border"
        style={{
          backgroundImage: `linear-gradient(180deg, var(--background) 0%, color-mix(in oklab, var(--terracotta) 12%, var(--background)) 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{ backgroundImage: `url(${textureClay})`, backgroundSize: "cover" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-5">
              <p className="text-eyebrow">§ 04 — Impact</p>
              <h2 className="text-display mt-4 text-4xl lg:text-6xl font-medium">
                The work behind
                <br />
                the claim.
              </h2>
            </div>
            <p className="lg:col-span-7 text-base lg:text-lg text-foreground/80 leading-relaxed max-w-2xl lg:self-end">
              Numbers we've delivered for the businesses we've partnered with. We measure
              success in years, not sprints.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-border">
            {METRICS.map((m, i) => (
              <div
                key={m.l}
                className={`p-8 lg:p-10 border-border ${
                  i < 3 ? "lg:border-r" : ""
                } ${i < 2 ? "border-b lg:border-b-0" : ""}`}
              >
                <p className="text-display text-5xl lg:text-7xl font-light text-primary">
                  {m.v}
                </p>
                <p className="mt-6 text-sm text-foreground/85 leading-relaxed max-w-[22ch]">
                  {m.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSPECTIVES */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <p className="text-eyebrow">§ 05 — The Padding Perspective</p>
              <h2 className="text-display mt-4 text-4xl lg:text-6xl font-medium">
                We take{" "}
                <span className="italic font-light text-primary">positions.</span>
                <br />
                <span className="text-muted-foreground">Not summaries.</span>
              </h2>
            </div>
            <a
              href="#"
              className="text-sm text-foreground/80 hover:text-primary underline underline-offset-4 decoration-border hover:decoration-primary"
            >
              All perspectives →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {PERSPECTIVES.map((p) => (
              <article
                key={p.title}
                className="group bg-background p-8 lg:p-10 hover:bg-card/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-eyebrow">
                  <span className="text-primary">{p.tag}</span>
                  <span>{p.date}</span>
                </div>
                <h3 className="text-display mt-8 text-2xl lg:text-[28px] font-medium leading-[1.15] group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="mt-5 text-sm text-foreground/70 leading-relaxed">
                  {p.excerpt}
                </p>
                <p className="mt-8 text-xs font-mono text-muted-foreground group-hover:text-primary">
                  Read perspective →
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="relative border-t border-border overflow-hidden bg-card/30"
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-28 lg:py-40 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-eyebrow">§ 06 — Begin</p>
            <h2 className="text-display mt-6 text-5xl lg:text-7xl font-medium leading-[1.02]">
              Most engagements begin with a{" "}
              <span className="italic font-light text-primary">
                30-minute briefing.
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-base lg:text-lg text-foreground/80 leading-relaxed">
              Tell us what you're trying to transform. We'll tell you, candidly, whether
              we're the right partner — and what the first 90 days could look like.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-4 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-primary/90"
              >
                Request a Briefing →
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-4 border border-border text-sm font-medium rounded-sm hover:border-foreground"
              >
                Submit an RFP
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10 flex flex-col justify-end">
            <div className="space-y-6">
              {[
                ["Project engagement", "Defined scope. 8–24 weeks. Fixed outcomes."],
                ["Retainer partnership", "Embedded team. Multi-quarter. Shared roadmap."],
                ["Advisory track", "Fractional leadership. Board-level access."],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-border pt-4">
                  <p className="text-display text-lg">{k}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
