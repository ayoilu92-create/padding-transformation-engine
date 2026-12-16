import { createFileRoute } from "@tanstack/react-router";
import heroLagos from "@/assets/hero-lagos.jpg";
import point2 from "@/assets/point2-product.jpg";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Padding Technologies — Digital Transformation, built for Africa" },
      {
        name: "description",
        content:
          "Padding Technologies partners with ambitious organizations to design products, build platforms, and create experiences that generate measurable impact.",
      },
      { property: "og:title", content: "Padding Technologies" },
      {
        property: "og:description",
        content:
          "We partner with ambitious organizations to design products, build platforms, and create experiences that generate measurable impact.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPage,
});

const SERVICES = [
  {
    no: "01",
    title: "Digital Transformation Consulting",
    body: "Helping organizations navigate digital change — diagnosing the operating model, designing the roadmap, and embedding the disciplines that make transformation stick.",
  },
  {
    no: "02",
    title: "Platform Engineering & Product Development",
    body: "Designing and building scalable platforms and enterprise-grade applications that improve customer experience and support long-term growth.",
  },
  {
    no: "03",
    title: "AI-Integrated Business Solutions",
    body: "Embedding applied intelligence into products and operations — automating the right work, surfacing the right insight, compounding value over time.",
  },
  {
    no: "04",
    title: "Operational & Technology Management",
    body: "Fractional leadership, governance, and the operating discipline to run technology well after the build is done.",
  },
  {
    no: "05",
    title: "Venture Building & Product-Led Growth",
    body: "From thesis to traction — we build, back, and operate ventures across mobility, fintech, proptech, and logistics.",
  },
];

const PROJECTS = [
  {
    tag: "Mobility Platform",
    title: "Point2 / Atlas",
    desc: "A mobility platform built for Lagos density, then engineered to travel. Operator-first, driver-first, city-first.",
    img: point2,
  },
  {
    tag: "Enterprise Platform",
    title: "Atlas Operator Console",
    desc: "An operator-grade console for fleet, dispatch, and city-level operations — live across one city, designed for twelve.",
    img: point2,
  },
  {
    tag: "Applied AI",
    title: "Demand Intelligence",
    desc: "A forecasting layer that turns operational data into pricing, supply, and routing decisions — without the data-science overhead.",
    img: point2,
  },
  {
    tag: "Fintech Infrastructure",
    title: "Settlement Rails",
    desc: "Driver, merchant, and partner settlement infrastructure built for African payment realities — multi-rail, reconciled, auditable.",
    img: point2,
  },
];

const PERSPECTIVES = [
  {
    tag: "Perspective",
    read: "6 min read",
    title: "Why Africa will not skip the consulting era",
    img: point2,
  },
  {
    tag: "Research",
    read: "9 min read",
    title: "The unbundling of Lagos fintech",
    img: point2,
  },
  {
    tag: "Founder Dispatch",
    read: "4 min read",
    title: "On building from Lagos, for the world",
    img: point2,
  },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* HERO — editorial, typography-first */}
      <section className="relative pt-40 lg:pt-56 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16">
          <div className="max-w-[1100px]">
            <p className="text-eyebrow mb-8">Padding Technologies — Lagos, est. 2026</p>
            <h1 className="text-display text-[44px] sm:text-[64px] lg:text-[88px] xl:text-[104px] font-medium leading-[0.98] tracking-[-0.03em]">
              Building digital products
              <br />
              people actually love.
            </h1>
            <p className="mt-10 max-w-2xl text-lg lg:text-xl text-foreground/75 leading-[1.6]">
              We partner with ambitious organizations to design products, build platforms,
              and create experiences that generate measurable impact.
            </p>
            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-sm hover:bg-foreground/85 transition-colors"
              >
                Start a Project
                <span aria-hidden>→</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-7 py-4 border border-border text-sm font-medium rounded-sm hover:border-foreground transition-colors"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>

        {/* Hero feature visual */}
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 mt-20 lg:mt-28">
          <div className="relative aspect-[16/8] overflow-hidden rounded-sm">
            <img
              src={heroLagos}
              alt="Lagos at dusk — the city Padding builds from"
              width={1920}
              height={960}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ABOUT — split layout */}
      <section id="about" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 py-28 lg:py-44 grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <p className="text-eyebrow">About</p>
          </div>
          <div className="lg:col-span-9 max-w-3xl">
            <p className="text-display text-2xl lg:text-[34px] font-light leading-[1.35] tracking-[-0.01em] text-foreground">
              At Padding Technologies, we help organizations navigate change and unlock
              sustainable growth in an increasingly complex and technology-driven world.
              Where businesses face constant disruption and evolving market demands, our
              mission is to bridge the gap between strategy and execution — pairing
              consulting, engineering, and venture-building expertise to reform
              operations, build digital capabilities, and create lasting value.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 mt-12 text-sm font-medium text-foreground border-b border-foreground pb-1 hover:gap-3 transition-all"
            >
              Discover more about Padding
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES — editorial rows */}
      <section id="services" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-12 mb-20 lg:mb-28">
            <div className="lg:col-span-3">
              <p className="text-eyebrow">Services</p>
            </div>
            <div className="lg:col-span-9 max-w-3xl">
              <h2 className="text-display text-4xl lg:text-[56px] font-medium leading-[1.05] tracking-[-0.02em]">
                Five practices.
                <br />
                <span className="text-muted-foreground">One transformation thesis.</span>
              </h2>
            </div>
          </div>

          <div>
            {SERVICES.map((s) => (
              <a
                key={s.no}
                href="#"
                className="group grid grid-cols-12 gap-6 lg:gap-12 py-10 lg:py-14 border-t border-border last:border-b transition-colors hover:bg-foreground/[0.02]"
              >
                <div className="col-span-2 lg:col-span-1">
                  <span className="font-mono text-xs text-muted-foreground">{s.no}</span>
                </div>
                <div className="col-span-10 lg:col-span-6">
                  <h3 className="text-display text-2xl lg:text-[36px] font-medium leading-[1.1] tracking-[-0.015em] group-hover:translate-x-1 transition-transform">
                    {s.title}
                  </h3>
                </div>
                <div className="col-span-12 lg:col-span-4 text-sm lg:text-[15px] text-foreground/65 leading-[1.7]">
                  {s.body}
                </div>
                <div className="hidden lg:flex col-span-1 justify-end items-start text-muted-foreground group-hover:text-foreground transition-colors">
                  <span aria-hidden>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="work" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20">
            <div>
              <p className="text-eyebrow mb-6">Projects</p>
              <h2 className="text-display text-4xl lg:text-[56px] font-medium leading-[1.05] tracking-[-0.02em] max-w-2xl">
                Selected work.
              </h2>
            </div>
            <a
              href="#"
              className="text-sm font-medium border-b border-foreground pb-1 hover:gap-3 inline-flex items-center gap-2 transition-all self-start"
            >
              See all <span aria-hidden>→</span>
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-16 lg:gap-x-12 lg:gap-y-24">
            {PROJECTS.map((p) => (
              <a key={p.title} href="#" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-card mb-6">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="text-eyebrow">{p.tag}</p>
                <h3 className="text-display mt-3 text-2xl lg:text-[28px] font-medium leading-tight tracking-[-0.01em]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed max-w-md">
                  {p.desc}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-16 lg:py-32">
          <div className="mb-16 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="text-eyebrow">Impact</p>
            </div>
            <div className="max-w-3xl lg:col-span-9">
              <h2 className="text-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] lg:text-[56px]">
                Progress you can see.
                <br />
                <span className="text-muted-foreground">Value that lasts.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-foreground/70 lg:text-lg">
                We shape each engagement around the change it needs to create, connecting
                strategy, product, and operations so progress can be measured where it matters.
              </p>
            </div>
          </div>

          <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
            <article>
              <p className="font-mono text-xs text-muted-foreground">01 / PERFORMANCE</p>
              <h3 className="text-display mt-5 text-2xl font-medium">Stronger businesses</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                Turn strategic priorities into clearer decisions, resilient operations, and
                sustainable growth.
              </p>
            </article>
            <article>
              <p className="font-mono text-xs text-muted-foreground">02 / EXPERIENCE</p>
              <h3 className="text-display mt-5 text-2xl font-medium">Better digital services</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                Make complex customer and employee journeys simpler through useful, dependable
                products.
              </p>
            </article>
            <article>
              <p className="font-mono text-xs text-muted-foreground">03 / OPPORTUNITY</p>
              <h3 className="text-display mt-5 text-2xl font-medium">New market value</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                Develop platforms and ventures grounded in local insight and designed to grow
                across markets.
              </p>
            </article>
          </div>

          <a
            href="#contact"
            className="mt-12 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium transition-all hover:gap-3"
          >
            Talk about the impact you want to make <span aria-hidden>→</span>
          </a>
        </div>
      </section>

      {/* PERSPECTIVES */}
      <section id="perspectives" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 py-24 lg:py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20">
            <div>
              <p className="text-eyebrow mb-6">Perspectives</p>
              <h2 className="text-display text-4xl lg:text-[56px] font-medium leading-[1.05] tracking-[-0.02em] max-w-2xl">
                Ideas worth sharing.
              </h2>
            </div>
            <a
              href="#"
              className="text-sm font-medium border-b border-foreground pb-1 inline-flex items-center gap-2 hover:gap-3 transition-all self-start"
            >
              All perspectives <span aria-hidden>→</span>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {PERSPECTIVES.map((p) => (
              <a key={p.title} href="#" className="group block">
                <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-card mb-6">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center gap-3 text-eyebrow">
                  <span>{p.tag}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span>{p.read}</span>
                </div>
                <h3 className="text-display mt-4 text-xl lg:text-[22px] font-medium leading-snug tracking-[-0.005em] group-hover:text-foreground/70 transition-colors">
                  {p.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — bold contrast block */}
      <section id="contact" className="scroll-mt-24 bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-16 py-28 lg:py-44">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-background/60">
            Ready to transform
          </p>
          <div className="mt-10 grid lg:grid-cols-12 gap-12 items-end">
            <h2 className="lg:col-span-8 text-display text-5xl lg:text-[88px] font-medium leading-[1.0] tracking-[-0.03em]">
              Let's build what
              <br />
              the future demands.
            </h2>
            <div className="lg:col-span-4">
              <p className="text-base lg:text-lg text-background/70 leading-relaxed max-w-md">
                Tell us what you're trying to transform. We'll tell you, candidly,
                whether we're the right partner — and what the first 90 days could
                look like.
              </p>
              <a
                href="#"
                className="mt-10 inline-flex items-center gap-2 px-7 py-4 bg-background text-foreground text-sm font-medium rounded-sm hover:bg-background/90 transition-colors"
              >
                Start a Conversation
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
