export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#1e3a8a,_#020617_70%)]" />
        <div className="absolute inset-0 -z-10 opacity-40 mix-blend-screen">
          <div className="mx-auto h-full w-full max-w-6xl bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.45),_transparent_60%)] blur-3xl" />
        </div>
        <div className="flex flex-col">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/70">
                <span className="text-xl font-semibold text-sky-400">S</span>
              </span>
              <div>
                <p className="text-base font-semibold tracking-wider text-slate-200">
                  Shree Advisory
                </p>
                <p className="text-sm text-slate-400">
                  Financial Services & Wealth Partner
                </p>
              </div>
            </div>
            <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
              <a className="transition hover:text-white" href="#services">
                Services
              </a>
              <a className="transition hover:text-white" href="#approach">
                Approach
              </a>
              <a className="transition hover:text-white" href="#insights">
                Insights
              </a>
              <a className="transition hover:text-white" href="#contact">
                Contact
              </a>
            </nav>
            <a
              className="hidden rounded-full border border-sky-400/60 px-5 py-2 text-sm font-semibold text-sky-200 transition hover:border-sky-300 hover:text-white md:inline-block"
              href="#contact"
            >
              Schedule a Consultation
            </a>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-24 pt-20 lg:flex-row lg:items-center lg:gap-24 lg:px-10">
            <div className="flex-1 space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-sky-200 ring-1 ring-white/10">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Chartered Financial Experts
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
                Building lasting wealth through disciplined, purpose-driven
                advisory.
              </h1>
              <p className="text-lg leading-relaxed text-slate-300 md:text-xl">
                Shree Financial Services Advisory partners with business owners,
                professionals, and families to craft resilient, tax-efficient
                strategies that balance growth, protection, and legacy.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-sky-400"
                  href="#contact"
                >
                  Start Your Wealth Plan
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300"
                  href="#services"
                >
                  Explore Services
                </a>
              </div>
              <dl className="grid grid-cols-2 gap-6 text-sm text-slate-300 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Assets Guided
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    $750M+
                  </dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Advisory Tenure
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    18 yrs
                  </dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Client Retention
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    97%
                  </dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Team Expertise
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    CFA | CFP | CA
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex-1">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,_rgba(14,165,233,0.25),_transparent_65%)] opacity-75" />
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-white">
                    Clarity Dashboard
                  </h2>
                  <p className="text-sm text-slate-300">
                    Insight snapshots from the Shree advisory console help you
                    stay on top of goals, risk, and liquidity in real time.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase text-slate-400">
                        Risk Score
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-lime-400">
                        82
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        In target corridor (70-85)
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase text-slate-400">
                        Liquidity Buffer
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-sky-300">
                        14.5 mos
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Immediate coverage secured
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase text-slate-400">
                        Goal Funding
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-amber-300">
                        92%
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Ahead of glide path by 8%
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase text-slate-400">
                        Tax Efficiency
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-emerald-300">
                        +17%
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Optimized via quarterly reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-28 px-6 py-24 lg:px-10">
        <section
          id="services"
          className="grid gap-10 lg:grid-cols-[1.2fr,_minmax(0,_1fr)] lg:gap-16"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Comprehensive advisory for each stage of your financial journey.
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              We align disciplined wealth management with actionable financial
              planning, ensuring that every rupee works toward your aspirations—
              from business expansion to multi-generational legacy.
            </p>
            <div className="grid gap-6 text-sm text-slate-300 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <p className="text-sm font-semibold text-sky-300">
                  Strategic Asset Allocation
                </p>
                <p className="mt-2 text-slate-300">
                  Data-led portfolio construction with quarterly rebalancing,
                  thematic overlays, and insulated downside strategies.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <p className="text-sm font-semibold text-sky-300">
                  Succession & Trust Planning
                </p>
                <p className="mt-2 text-slate-300">
                  Architecting governance, trusts, and tax-efficient transfers to
                  safeguard family continuity and intent.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {[
              {
                title: "Wealth & Investment Advisory",
                body: "Holistic asset management across equity, debt, alternatives, and offshore allocations with continuous performance oversight.",
              },
              {
                title: "Comprehensive Financial Planning",
                body: "Goal-based planning, retirement readiness models, and cash-flow optimization tailored for entrepreneurs & professionals.",
              },
              {
                title: "Risk & Insurance Architecture",
                body: "Protection-first approach balancing business continuity, key-person coverage, health, and liability management.",
              },
              {
                title: "Corporate Treasury & CFO Desk",
                body: "Treasury optimization, credit structuring, and board-level reporting for mid-market enterprises and family offices.",
              },
            ].map((service) => (
              <article
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900/30 to-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-[0_20px_60px_-25px_rgba(15,118,230,0.55)]"
              >
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300">{service.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="approach"
          className="flex flex-col gap-12 rounded-[40px] border border-white/10 bg-slate-900/40 p-10 lg:flex-row lg:items-center"
        >
          <div className="flex-1 space-y-6">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
              Advisory Philosophy
            </span>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Transparent partnership anchored in measurable outcomes.
            </h2>
            <p className="text-base text-slate-300">
              Our consultative model blends rigorous research with human insight.
              Every engagement is documented, benchmarked, and reviewed to ensure
              clarity and confidence.
            </p>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                Dedicated advisory pods led by chartered professionals and
                supported by sector specialists.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                Quarterly strategy councils reviewing macro shifts, portfolio
                exposures, and tax positioning.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                Integrated digital vault and client portal for real-time access
                to investments, documentation, and compliance.
              </li>
            </ul>
          </div>
          <ol className="flex flex-1 flex-col gap-5 text-sm text-slate-300">
            {[
              {
                title: "Discovery & Diagnostics",
                desc: "Assess financial inventories, risk appetite, taxation, and family governance priorities.",
              },
              {
                title: "Blueprint & Execution",
                desc: "Craft a documented advisory charter with asset allocation, mandate, and timeline alignment.",
              },
              {
                title: "Stewardship & Review",
                desc: "Monthly reporting, on-demand strategy huddles, and measurable performance scorecards.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-3xl border border-white/10 bg-slate-950/60 p-6 pr-8"
              >
                <span className="absolute left-6 top-6 text-4xl font-bold text-slate-800">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <div className="ml-12 space-y-2">
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="insights"
          className="grid gap-8 rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900/50 via-slate-950 to-slate-950/80 p-10 lg:grid-cols-[minmax(0,_1.4fr),_1fr]"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Insights shaping resilient financial decisions.
            </h2>
            <p className="text-base text-slate-300">
              Shree Research collates macro, sectoral, and policy developments to
              give you forward-looking guidance across asset classes.
            </p>
            <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
              <article className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-xs uppercase tracking-wide text-sky-300">
                  Policy Watch · Nov 2024
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  Interim budget implications for high-growth enterprises
                </h3>
                <p className="mt-3">
                  Regulatory recalibration around capital gains and ESOP pools
                  opens tactical opportunities for promoter liquidity.
                </p>
              </article>
              <article className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-xs uppercase tracking-wide text-sky-300">
                  Market Pulse · Oct 2024
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  Navigating fixed income in a rising rate environment
                </h3>
                <p className="mt-3">
                  Layered duration strategies and credit filters to secure
                  post-tax yields above inflation.
                </p>
              </article>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                Intelligence Brief
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                Stay ahead with our monthly wealth letter.
              </h3>
              <p className="mt-4 text-sm text-slate-300">
                Curated insights, strategic perspectives, and compliance updates
                to navigate evolving markets with confidence.
              </p>
            </div>
            <form className="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                aria-label="Email address"
                className="w-full rounded-full border border-white/20 bg-slate-900/80 px-5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                type="email"
                placeholder="name@company.com"
              />
              <button
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                type="button"
              >
                Join Briefing
              </button>
            </form>
            <p className="mt-3 text-xs text-slate-500">
              We respect your inbox. Unsubscribe anytime.
            </p>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Trusted by leadership teams and families nationwide.
            </h2>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                quote:
                  "Shree Advisory helped align our promoter liquidity plan with institutional investor expectations, unlocking a strategic round with minimal dilution.",
                name: "Ananya Patel",
                role: "Founder, ThriveBio Labs",
              },
              {
                quote:
                  "Their risk governance frameworks ensured our family office transitioned seamlessly to a multi-generation structure without friction.",
                name: "Raghav Mehta",
                role: "Director, Mehta Constructions",
              },
              {
                quote:
                  "Quarterly councils have transformed the way our board views capital allocation, compressing decision cycles and elevating accountability.",
                name: "Suhani Desai",
                role: "CFO, Northshore Retail",
              },
            ].map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-3xl border border-white/10 bg-slate-950/60 p-8"
              >
                <p className="text-lg text-slate-200">&ldquo;{testimonial.quote}&rdquo;</p>
                <footer className="mt-4 text-sm text-slate-400">
                  <span className="font-semibold text-white">
                    {testimonial.name}
                  </span>{" "}
                  · {testimonial.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-slate-950"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.2),_transparent_60%)]" />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-16 text-slate-200 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Let&apos;s architect your financial future.
            </h2>
            <p className="text-base text-slate-300">
              Schedule an introductory conversation with our lead advisors to
              explore bespoke strategies for your portfolio.
            </p>
          </div>
          <div className="flex flex-col gap-4 text-sm text-slate-300 md:flex-row md:items-center">
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-6 py-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Email
              </p>
              <a
                className="mt-2 text-base font-semibold text-white transition hover:text-sky-300"
                href="mailto:connect@shreeadvisory.com"
              >
                connect@shreeadvisory.com
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-6 py-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Direct Line
              </p>
              <a
                className="mt-2 text-base font-semibold text-white transition hover:text-sky-300"
                href="tel:+911234567890"
              >
                +91 123 456 7890
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-xs text-slate-400 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} Shree Financial Services Advisory.</p>
          <div className="flex gap-6">
            <a className="transition hover:text-white" href="#">
              Privacy
            </a>
            <a className="transition hover:text-white" href="#">
              SEBI Disclosures
            </a>
            <a className="transition hover:text-white" href="#">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
