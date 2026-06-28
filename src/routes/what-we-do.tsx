import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

type Deliverable = {
  name: string;
  summary: string;
  scope: string[];
  duration: string;
  artefact: string;
};

type Practice = {
  no: string;
  eyebrow: string;
  title: string;
  body: string;
  deliverables: Deliverable[];
  outcomes: [string, string][];
};

const PRACTICES: Practice[] = [
  {
    no: "01",
    eyebrow: "Consult",
    title: "Digital Transformation Consulting",
    body: "We rebuild the operating architecture of African businesses — from board-room thesis through enterprise-wide adoption. Strategy that ships, not strategy that sits.",
    deliverables: [
      {
        name: "Digital Readiness Diagnostic",
        summary:
          "A board-grade read on where your organisation actually stands — operating model, data, technology, talent, and risk — benchmarked against the bar your strategy requires.",
        scope: [
          "Executive & functional interviews (12–25)",
          "Technology, data and process audit",
          "Capability and talent gap analysis",
          "Maturity scorecard vs. peer benchmark",
        ],
        duration: "2–4 weeks",
        artefact: "Diagnostic report + 90-min board readout",
      },
      {
        name: "Target Operating Model",
        summary:
          "The end-state organisation — structure, decision rights, processes, and platforms — designed to deliver the strategy at the cost and speed the business needs.",
        scope: [
          "Future-state org & decision rights",
          "Process redesign for top 5 value streams",
          "Platform & data architecture blueprint",
          "Cost-to-serve and OpEx model",
        ],
        duration: "4–6 weeks",
        artefact: "TOM blueprint + transition roadmap",
      },
      {
        name: "Enterprise Programme Design",
        summary:
          "The execution plan that turns a roadmap into delivery — sequencing, governance, KPIs, and the funding case the board will sign.",
        scope: [
          "Workstream sequencing & dependencies",
          "Governance & PMO operating cadence",
          "Business case & financial model",
          "Risk register and mitigation plan",
        ],
        duration: "3–5 weeks",
        artefact: "Programme charter + funded business case",
      },
      {
        name: "Change & Adoption Runbook",
        summary:
          "The people side, engineered. Stakeholder maps, comms plays, training curricula and adoption KPIs so the transformation actually lands on the floor.",
        scope: [
          "Stakeholder map & influence model",
          "Comms calendar and narrative kit",
          "Role-based training curricula",
          "Adoption telemetry & nudge plan",
        ],
        duration: "Continuous",
        artefact: "Runbook + adoption dashboard",
      },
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
      {
        name: "Platform Architecture",
        summary:
          "The reference architecture for a system that has to survive Lagos traffic patterns, intermittent connectivity, and 10× growth — without a rewrite.",
        scope: [
          "Domain & service decomposition",
          "Data architecture and storage tiering",
          "Resilience, caching and failover design",
          "Security, identity and audit model",
        ],
        duration: "3–5 weeks",
        artefact: "Architecture decision records + reference diagrams",
      },
      {
        name: "Full-Stack Engineering",
        summary:
          "Senior engineering pods — product, frontend, backend, infra — that ship the platform end to end and stay on to operate it.",
        scope: [
          "Product & design system",
          "Web, mobile and backend services",
          "Infrastructure-as-code & CI/CD",
          "Observability and on-call rotation",
        ],
        duration: "3–12 months",
        artefact: "Production platform + handover docs",
      },
      {
        name: "API & Integration Layer",
        summary:
          "The connective tissue between your platform and the banks, regulators, telcos and partner systems it has to speak to.",
        scope: [
          "API gateway and versioning strategy",
          "Partner & third-party integrations",
          "Event bus and async workflows",
          "Sandbox and partner onboarding kit",
        ],
        duration: "4–10 weeks",
        artefact: "Integration platform + partner docs",
      },
      {
        name: "DevEx & Release Pipeline",
        summary:
          "The pipeline that lets a small team ship safely, often, and out of hours — automated tests, environments, and release controls.",
        scope: [
          "Branching, review and release policy",
          "Automated test pyramid",
          "Ephemeral environments per PR",
          "Progressive delivery & rollback",
        ],
        duration: "3–6 weeks",
        artefact: "Release platform + engineering handbook",
      },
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
      {
        name: "AI Opportunity Map",
        summary:
          "A ranked portfolio of the workflows where AI actually pays for itself — sized for value, feasibility, and time-to-impact.",
        scope: [
          "Workflow inventory & value sizing",
          "Data readiness assessment",
          "Build / buy / partner shortlist",
          "Sequenced 12-month AI roadmap",
        ],
        duration: "3–4 weeks",
        artefact: "Opportunity portfolio + funded pilot picks",
      },
      {
        name: "Intelligent Automation",
        summary:
          "End-to-end automation of a specific workflow — discovery to production — combining LLMs, classical ML, and orchestration where each is best.",
        scope: [
          "Workflow redesign & exception handling",
          "Model selection, fine-tuning and eval",
          "Human-in-the-loop tooling",
          "Production deployment & monitoring",
        ],
        duration: "8–16 weeks per workflow",
        artefact: "Live automation + ops runbook",
      },
      {
        name: "Data Infrastructure",
        summary:
          "The data foundation AI actually needs — pipelines, contracts, quality, and a warehouse the business can trust.",
        scope: [
          "Source ingestion & CDC pipelines",
          "Data contracts and quality SLAs",
          "Warehouse / lakehouse modelling",
          "Self-serve analytics layer",
        ],
        duration: "8–14 weeks",
        artefact: "Data platform + lineage catalogue",
      },
      {
        name: "Model Governance",
        summary:
          "The controls that keep AI in production safe, explainable, and defensible to regulators and the board.",
        scope: [
          "Model inventory and risk tiering",
          "Evaluation harness & guardrails",
          "Drift, bias and incident monitoring",
          "Policy, audit and approval workflow",
        ],
        duration: "4–6 weeks",
        artefact: "Governance framework + control library",
      },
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
      {
        name: "Fractional CTO / CIO",
        summary:
          "Senior technology leadership embedded in the executive team — accountable for strategy, delivery, and the engineering org — without a full-time hire.",
        scope: [
          "Executive committee participation",
          "Tech strategy & roadmap ownership",
          "Engineering org design & hiring",
          "Board and investor reporting",
        ],
        duration: "6–24 months",
        artefact: "Operating cadence + quarterly board pack",
      },
      {
        name: "Tech Governance",
        summary:
          "The lightweight controls that keep technology investment, risk, and architecture aligned to the business — without slowing the team down.",
        scope: [
          "Architecture review board",
          "Investment & portfolio review",
          "Security, privacy and compliance",
          "KPI tree and reporting model",
        ],
        duration: "Continuous",
        artefact: "Governance charter + quarterly review",
      },
      {
        name: "Vendor & SLA Management",
        summary:
          "Active management of your technology vendors — contracts, SLAs, performance and cost — so suppliers deliver what the business actually bought.",
        scope: [
          "Vendor inventory & spend review",
          "SLA design and enforcement",
          "Renewal and renegotiation",
          "Exit and continuity planning",
        ],
        duration: "Continuous",
        artefact: "Vendor scorecard + renegotiated contracts",
      },
      {
        name: "Cost & Risk Reviews",
        summary:
          "Quarterly deep-dives on technology cost, infrastructure efficiency, and the risks that could take the business offline.",
        scope: [
          "Cloud & infrastructure cost audit",
          "Resilience & DR tabletop",
          "Security posture review",
          "Top-10 risk register and owners",
        ],
        duration: "Quarterly",
        artefact: "Review pack + remediation plan",
      },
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
      {
        name: "Venture Studio",
        summary:
          "We co-build new ventures from thesis to first revenue — bringing operators, capital, engineering, and the Padding playbook to the table.",
        scope: [
          "Thesis validation & market sizing",
          "MVP build and launch",
          "Founding team and operator hire",
          "Seed capital syndication",
        ],
        duration: "6–18 months",
        artefact: "Operating venture + cap table",
      },
      {
        name: "PLG Strategy",
        summary:
          "Product-led growth designed for African distribution — onboarding, activation and monetisation loops that compound on low-bandwidth, multi-currency reality.",
        scope: [
          "Activation and aha-moment design",
          "Pricing and packaging",
          "Referral and viral loops",
          "Experimentation system",
        ],
        duration: "6–10 weeks",
        artefact: "PLG playbook + experiment backlog",
      },
      {
        name: "Go-to-Market Engine",
        summary:
          "The repeatable revenue engine — segmentation, channels, sales motion, and the operating cadence that scales a venture past founder-led sales.",
        scope: [
          "ICP and segmentation",
          "Channel strategy & partnerships",
          "Sales motion and enablement",
          "Pipeline cadence and forecasting",
        ],
        duration: "8–12 weeks",
        artefact: "GTM plan + first-90-days runbook",
      },
      {
        name: "Operator Network",
        summary:
          "Access to a curated network of operators, advisors and capital across Lagos, Nairobi, Cairo and Cape Town — on-demand for the ventures we back and the clients we serve.",
        scope: [
          "Advisor and operator matching",
          "Capital introductions",
          "Talent pipeline access",
          "Peer-CEO forum",
        ],
        duration: "Ongoing",
        artefact: "Network access + intro pipeline",
      },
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

type SelectedDeliverable = { practice: Practice; deliverable: Deliverable };

function WhatWeDoPage() {
  const [selected, setSelected] = useState<SelectedDeliverable | null>(null);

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
                      <li key={d.name} className="bg-background">
                        <button
                          type="button"
                          onClick={() => setSelected({ practice: p, deliverable: d })}
                          className="w-full text-left px-4 py-3 text-sm text-foreground/85 flex items-center justify-between gap-3 hover:bg-card/60 hover:text-foreground group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-colors cursor-pointer"
                          aria-label={`View details for ${d.name}`}
                        >
                          <span>{d.name}</span>
                          <span className="font-mono text-[11px] text-muted-foreground group-hover:text-primary transition-colors">→</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[11px] text-muted-foreground uppercase tracking-wider">
                    Tap a deliverable for scope, duration and artefact
                  </p>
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

      {/* DELIVERABLE DETAIL DIALOG */}
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl border-border bg-background">
          {selected && (
            <>
              <DialogHeader>
                <p className="font-mono text-[11px] text-primary uppercase tracking-wider">
                  {selected.practice.no} — {selected.practice.eyebrow}
                </p>
                <DialogTitle className="text-display text-2xl lg:text-3xl font-medium leading-tight pr-6">
                  {selected.deliverable.name}
                </DialogTitle>
                <DialogDescription className="text-base text-foreground/80 leading-relaxed pt-2">
                  {selected.deliverable.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-6 pt-2 border-t border-border mt-2 pt-5">
                <div>
                  <p className="text-eyebrow mb-2">Duration</p>
                  <p className="text-display text-lg font-medium">{selected.deliverable.duration}</p>
                </div>
                <div>
                  <p className="text-eyebrow mb-2">Artefact</p>
                  <p className="text-sm text-foreground/85 leading-snug">{selected.deliverable.artefact}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-border">
                <p className="text-eyebrow mb-3">Scope of work</p>
                <ul className="flex flex-col gap-2">
                  {selected.deliverable.scope.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-sm text-foreground/85">
                      <span className="font-mono text-[11px] text-primary mt-1.5">▸</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-5 border-t border-border">
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-primary/90"
                >
                  Request a briefing on this →
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-border text-sm font-medium rounded-sm hover:border-foreground"
                >
                  Close
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
