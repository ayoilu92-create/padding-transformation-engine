const COLS = [
  {
    title: "The Firm",
    links: ["About Us", "Leadership", "Advisory Board", "Roadmap", "Press"],
  },
  {
    title: "Practice",
    links: [
      "Digital Transformation",
      "Platform Engineering",
      "AI Solutions",
      "Ops Management",
      "Venture Building",
    ],
  },
  {
    title: "Portfolio",
    links: ["Point2 / Atlas", "Client Platforms", "Open Source", "Venture Pipeline"],
  },
  {
    title: "Perspectives",
    links: ["Articles", "Research", "Whitepapers", "Founder Dispatches", "Events"],
  },
  {
    title: "Work With Us",
    links: ["Careers", "Graduate Programme", "Advisor Track", "Partnerships", "Investors"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-primary rounded-full" />
              <span className="text-display text-lg font-medium">Padding Technologies</span>
            </div>
            <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
              The transformation partner for ambitious African businesses. Headquartered in
              Ologolo, Lekki. Building from Lagos, for the world.
            </p>
            <div className="mt-8">
              <p className="text-eyebrow">Founder Dispatches</p>
              <form className="mt-3 flex gap-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 bg-transparent border border-border px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-primary"
                />
                <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-5 gap-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-eyebrow mb-4">{c.title}</p>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-[13px] text-foreground/75 hover:text-primary transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Padding Technologies Limited. Registered in the Federal Republic of Nigeria.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Use</a>
            <a href="#" className="hover:text-foreground">Cookie Settings</a>
            <a href="#" className="hover:text-foreground">Accessibility</a>
            <span className="font-mono">[Africa] [Europe] [Middle East]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
