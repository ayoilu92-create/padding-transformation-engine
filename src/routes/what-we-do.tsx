import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import textureClay from "@/assets/texture-clay.jpg";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do — Padding Technologies" },
      {
        name: "description",
        content:
          "Five integrated practices — consulting, platform engineering, applied AI, operations, and venture building — delivered as one transformation engagement.",
      },
      { property: "og:title", content: "What We Do — Padding Technologies" },
      {
        property: "og:description",
        content:
          "Strategy, software, AI, operations and venture building under one roof. One team, one engagement.",
      },
    ],
  }),
  component: WhatWeDoPage,
});

const PRACTICES = [
  {
    no: "01",
    eyebrow: "Consult",
    title: "Digital Transformation Consulting",
    body: "We rebuild the operating architecture of African businesses — from board-room thesis through enterprise-wide adoption. Strategy that ships, not strategy that sits.",
    deliverables: [
      "Digital Readiness Diagnostic",
      "Target Operating Model",
      "Enterprise Programme Design",
      "Change & Adoption Runbook",
    ],
    outcomes: [
      ["6–10 wks", "Diagnostic to roadmap"],
      ["38%", "Avg. opex reduction"],
    ],
  },
  {
    no: "02",
    eyebrow: "Build",
    title: "Platform Engineering & Product Development",
    body: "Platforms built to survive scale and the Lagos network. Architecture, full-stack engineering, and the integration plumbing that holds the enterprise together when traffic doubles overnight.",
    deliverables: [
      "Platform Architecture",
      "Full-Stack Engineering",
      "API & Integration Layer",
      "DevEx & Release Pipeline",
    ],
    outcomes: [
      ["6 mo.", "Median kickoff → live"],
      ["₦2.4B+", "Volume on shipped platforms"],
    ],
  },
  {
    no: "03",
    eyebrow: "Automate",
    title: "AI-Integrated Business Solutions",
    body: "Applied intelligence, not press releases. We pick the workflows where AI compounds — automate them, instrument them, and govern the data underneath so the gains hold.",
    deliverables: [
      "AI Opportunity Map",
      "Intelligent Automation",
      "Data Infrastructure",
      "Model Governance",
    ],
    outcomes: [
      ["4×", "Throughput on automated ops"],
      ["12 wks", "First model in production"],
    ],
  },
  {
    no: "04",
    eyebrow: "Operate",
    title: "Operational & Technology Management",
    body: "We don't just advise — we operate. Fractional CTO/CIO leadership, governance discipline, and vendor management for organisations that need senior technology hands without the hire.",
    deliverables: [
      "Fractional CTO / CIO",
      "Tech Governance",
      "Vendor & SLA Management",
      "Cost & Risk Reviews",
    ],
    outcomes: [
      ["Quarterly", "Board-grade reporting"],
      ["1 day", "Avg. incident response"],
    ],
  },
  {
    no: "05",
    eyebrow: "Build Ventures",
    title: "Venture Building & Product-Led Growth",
    body: "From thesis to traction. We build, back, and operate ventures across mobility, fintech, proptech and logistics — and the playbook from those ventures is the playbook we bring to clients.",
    deliverables: [
      "Venture Studio",
      "PLG Strategy",
      "Go-to-Market Engine",
      "Operator Network",
    ],
    outcomes: [
      ["Point2 / Atlas", "Flagship venture, Lagos"],
      ["4", "Active sectors"],
    ],
  },
];

const ENGAGEMENT = [
  {
    no: "I",
    title: "Briefing",
    duration: "30 min",
    body: "A candid conversation. You describe what you're trying to transform. We tell you whether we're the right partner.",
  },
  {
    no: "II",
    title: "Diagnostic",
    duration: "2–4 weeks",
    body: "Operating model, technology stack, data, organisation. We document where you are and what's blocking the leap.",
  },
  {
    no: "III",
    title: "Design",
    duration: "4–6 weeks",
    body: "Target architecture, sequencing, business case. A plan an executive committee can sign — and an engineering team can build.",
  },
  {
    no: "IV",
    title: "Build & Operate",
    duration: "6–24 months",
    body: "We ship the platform, run it with you, and stay long enough to make the transformation stick. Measured in years, not sprints.",
  },
];

const PRINCIPLES = [
  {
    k: "Advise + Build",
    v: "Strategy and engineering on the same team, in the same engagement. No baton-passes between firms.",
  },
  {
    k: "Operate, don't drop",
    v: "We stay on to run what we ship. Accountability survives the kickoff slide.",
  },
  {
    k: "Africa-first, world-ready",
    v: "Built for Lagos density, networks and regulators — then engineered to travel.",
  },
  {
    k: "Years, not sprints",
    v: "We measure success in the curve of the business over multi-year horizons.",
  },
];

function WhatWeDoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* HERO */}
      <section className="relative border-b border-border">
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url(${textureClay})`, backgroundSize: "cover" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-36 lg:pt-44 pb-20 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-eyebrow">
                <span className="inline-block w-6 h-px bg-primary" />
                <span>§ What We Do</span>
              </div>
              <h1 className="text-display mt-6 text-[44px] sm:text-[64px] lg:text-[88px] font-medium leading-[0.96] tracking-tight">
                Five practices.
                <br />
                <span className="text-muted-foreground">One transformation</span>
                <br />
                <span className="italic font-light text-primary">engagement.</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-6">
              <span className="inline-block w-10 h-px bg-primary mb-5" />
              <p className="text-display text-xl lg:text-2xl font-medium leading-snug">
                Most firms either advise or build. We do both, with the same team, in the same engagement.
              </p>
              <p className="mt-6 text-base text-foreground/80 leading-relaxed">
                Padding is organised as a single integrated practice. The five disciplines below are
                doorways into the same transformation work — not isolated service lines. Pick the doorway
                that matches today's problem; we'll bring the rest of the firm with us.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-primary/90"
                >
                  Request a Briefing <span aria-hidden>→</span>
                </a>
                <a
                  href="#practices"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-border text-sm font-medium rounded-sm hover:border-foreground"
                >
                  Jump to practices
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AT-A-GLANCE */}
      <section className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-border">
            {PRACTICES.map((p) => (
              <a
                key={p.no}
                href={`#p-${p.no}`}
                className="group bg-background p-5 lg:p-6 hover:bg-card/60 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-primary">{p.no}</span>
                  <span aria-hidden className="text-muted-foreground group-hover:text-primary transition-colors">↓</span>
                </div>
                <p className="text-display mt-3 text-lg lg:text-xl font-medium leading-tight">{p.eyebrow}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICES — long form */}
      <section id="practices" className="relative">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
          <div className="border-t border-border">
            {PRACTICES.map((p) => (
              <article
                id={`p-${p.no}`}
                key={p.no}
                className="grid grid-cols-12 gap-6 lg:gap-10 py-14 lg:py-20 border-b border-border scroll-mt-24"
              >
                <div className="col-span-12 lg:col-span-3">
                  <span className="font-mono text-xs text-primary">{p.no} — {p.eyebrow}</span>
                  <h2 className="text-display mt-4 text-3xl lg:text-4xl font-medium leading-[1.05]">
                    {p.title}
                  </h2>
                </div>

                <div className="col-span-12 lg:col-span-5">
                  <p className="text-base lg:text-lg text-foreground/85 leading-relaxed">
                    {p.body}
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    {p.outcomes.map(([v, l]) => (
                      <div key={l} className="border-t border-border pt-3">
                        <p className="text-display text-2xl lg:text-3xl text-primary font-light">{v}</p>
                        <p className="mt-1 text-[11px] text-muted-foreground leading-snug uppercase tracking-wider">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-4">
                  <p className="text-eyebrow mb-4">What we deliver</p>
                  <ul className="flex flex-col gap-px bg-border border border-border">
                    {p.deliverables.map((d) => (
                      <li key={d} className="bg-background px-4 py-3 text-sm text-foreground/85 flex items-center justify-between">
                        <span>{d}</span>
                        <span className="font-mono text-[11px] text-muted-foreground">→</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE ENGAGE */}
      <section className="relative border-t border-border bg-card/40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <p className="text-eyebrow">§ How we engage</p>
              <h2 className="text-display mt-4 text-4xl lg:text-6xl font-medium leading-[1.05]">
                From briefing
                <br />
                <span className="text-muted-foreground">to operating system.</span>
              </h2>
            </div>
            <p className="lg:col-span-7 lg:self-end text-base lg:text-lg text-foreground/80 leading-relaxed max-w-2xl">
              A predictable arc. Every engagement begins with a 30-minute briefing and ends with a system
              we run alongside you. Phases compress or extend, but the shape doesn't change.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {ENGAGEMENT.map((e) => (
              <div key={e.no} className="bg-background p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">Phase {e.no}</span>
                  <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">{e.duration}</span>
                </div>
                <p className="text-display mt-6 text-2xl font-medium">{e.title}</p>
                <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-eyebrow">§ Principles</p>
            <h2 className="text-display mt-4 text-3xl lg:text-5xl font-medium leading-[1.05]">
              How we work,
              <br />
              <span className="italic font-light text-primary">non-negotiable.</span>
            </h2>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
            {PRINCIPLES.map((p) => (
              <div key={p.k} className="border-t border-border pt-5">
                <p className="text-display text-lg font-medium">{p.k}</p>
                <p className="mt-2 text-sm text-foreground/75 leading-relaxed">{p.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative border-t border-border bg-card/30">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-eyebrow">§ Begin</p>
            <h2 className="text-display mt-6 text-4xl lg:text-6xl font-medium leading-[1.05]">
              Bring us the problem.
              <br />
              <span className="italic font-light text-primary">We'll bring the firm.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base text-foreground/80 leading-relaxed">
              Tell us what you're trying to transform. We'll respond within two business days with a candid
              read on fit and a first-90-days sketch.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-4 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-primary/90"
            >
              Request a Briefing →
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-4 border border-border text-sm font-medium rounded-sm hover:border-foreground"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
