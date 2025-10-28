const sections = {
  services: [
    {
      title: "Financial Reporting",
      description:
        "Clear, audit-ready statements that help executives and stakeholders make confident decisions.",
    },
    {
      title: "Tax Strategy & Compliance",
      description:
        "Proactive planning and filing support that keeps you compliant while optimizing tax positions.",
    },
    {
      title: "CFO Advisory",
      description:
        "Fractional CFO support to forecast growth, manage cash flow, and align your finances with strategy.",
    },
  ],
  testimonials: [
    {
      quote:
        "ISI is the first firm that truly understood our growth trajectory. Their guidance transformed our financial visibility.",
      name: "Avery Chen",
      role: "CEO, Nimbus Logistics",
    },
    {
      quote:
        "Their advisory team streamlined reporting across our portfolio and gave investors real-time confidence.",
      name: "Jordan Malik",
      role: "Managing Partner, Horizon Ventures",
    },
  ],
  stats: [
    { value: "25+", label: "Years of advisory excellence" },
    { value: "$4B", label: "Assets guided across clients" },
    { value: "98%", label: "Client retention year over year" },
  ],
  disciplines: [
    {
      label: "Consulting",
      description: "Transformation roadmaps pairing operational redesign with financial discipline.",
    },
    {
      label: "Tax",
      description: "Multi-jurisdiction planning supported by ongoing compliance surveillance.",
    },
    {
      label: "Accounting",
      description: "Cloud-native close and consolidation workflows led by seasoned controllers.",
    },
    {
      label: "Auditing",
      description: "Independent assurance engagements anchored in transparent stakeholder communication.",
    },
  ],
};

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#85080a]/90 via-[#9b090c]/80 to-[#420203]/80" />
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        </div>
        <div className="relative z-10">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#85080a] font-semibold tracking-tight">
                ISI
              </div>
              <div className="leading-tight">
                <p className="text-lg font-semibold uppercase">ISI</p>
                <p className="text-sm text-white/80">Consulting · Tax · Accounting · Auditing</p>
              </div>
            </div>
            <div className="hidden items-center gap-10 text-sm font-medium uppercase tracking-wide lg:flex">
              <a href="#services" className="hover:text-white/60 transition-colors">
                Services
              </a>
              <a href="#approach" className="hover:text-white/60 transition-colors">
                Our Approach
              </a>
              <a href="#insights" className="hover:text-white/60 transition-colors">
                Insights
              </a>
              <a href="#contact" className="hover:text-white/60 transition-colors">
                Contact
              </a>
            </div>
            <a
              href="#contact"
              className="hidden rounded-full border border-white/60 bg-white px-6 py-2 text-sm font-semibold text-[#85080a] transition hover:border-white hover:bg-white/90 lg:inline-flex"
            >
              Book a Consultation
            </a>
          </nav>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-16">
            <div className="text-white">
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-widest text-white/80">
                Integrated expertise across consulting, tax, accounting, and auditing
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Advisors who align every financial discipline behind your growth.
              </h1>
              <p className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
                ISI partners unite consulting, tax, accounting, and auditing specialists to modernize operating models, anticipate regulatory change, and deliver board-ready confidence for scaling organizations.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-7 py-3 text-center text-sm font-semibold uppercase tracking-wide text-[#85080a] shadow-lg shadow-black/10 transition hover:bg-white/90"
                >
                  Schedule a Strategy Call
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-white/50 px-7 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white"
                >
                  Explore Services
                </a>
              </div>
              <div className="mt-12 grid gap-6 sm:grid-cols-3">
                {sections.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                    <p className="text-3xl font-semibold">{stat.value}</p>
                    <p className="mt-2 text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-3xl bg-white/15 blur-2xl" aria-hidden />
              <div className="rounded-3xl border border-white/30 bg-white/95 p-8 text-slate-900 shadow-2xl shadow-black/10">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#85080a]">
                  Integrated Practice Pod
                </p>
                <h2 className="mt-4 text-2xl font-semibold">
                  One engagement, four disciplines in lockstep
                </h2>
                <p className="mt-4 text-sm text-slate-600">
                  Each client receives a dedicated lead partner who orchestrates consulting, tax, accounting, and auditing specialists to surface risk, unlock efficiency, and support executive decisions.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {sections.disciplines.map((area) => (
                    <div key={area.label} className="rounded-xl bg-slate-900/5 p-4">
                      <p className="text-sm font-semibold text-slate-900">{area.label}</p>
                      <p className="mt-2 text-xs text-slate-600">{area.description}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-xs text-slate-500">
                  Engagement pods stay embedded through quarterly reviews, ensuring consistency from first consultation to year-end assurance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-24 bg-white pb-24">
        <section id="services" className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#85080a]">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Engineered for high-stakes financial stewardship
            </h2>
            <p className="mt-4 text-base text-slate-600">
              We align accounting rigor with technology-forward processes to deliver clarity, speed, and actionable insights for leadership teams.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {sections.services.map((service) => (
              <div
                key={service.title}
                className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-40px_rgba(133,8,10,0.6)] transition hover:-translate-y-2 hover:border-[#85080a] hover:shadow-[0_30px_90px_-50px_rgba(133,8,10,0.7)]"
              >
                <div className="h-14 w-14 rounded-xl bg-[#85080a]/10 text-[#85080a] transition group-hover:bg-[#85080a] group-hover:text-white" />
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-4 text-sm text-slate-600">{service.description}</p>
                <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#85080a]">
                  Learn more
                  <span aria-hidden>→</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="approach" className="bg-slate-50/80 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#85080a]">
                  Our Approach
                </span>
                <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                  A boutique firm with enterprise-grade capabilities
                </h2>
                <p className="mt-4 text-base text-slate-600">
                  Every engagement is led by senior partners who integrate industry nuances, regulatory expertise, and proprietary analytics to build confidence for boards and investors.
                </p>
                <div className="mt-10 space-y-6">
                  {[
                    {
                      title: "Partner-led teams",
                      description:
                        "Access seasoned advisors who know when to challenge assumptions and when to reinforce what works.",
                    },
                    {
                      title: "Data-rich insights",
                      description:
                        "We layer predictive modeling into traditional reporting to reveal opportunities before they surface in the numbers.",
                    },
                    {
                      title: "Regulatory foresight",
                      description:
                        "Global tax and compliance experts monitor policy shifts so your expansion plans stay on schedule.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                      <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 -translate-x-6 rounded-3xl bg-gradient-to-br from-[#85080a]/10 via-white to-white shadow-2xl" aria-hidden />
                <div className="relative rounded-3xl border border-slate-200 bg-white p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#85080a]">
                    Trusted by finance leaders
                  </p>
                  <div className="mt-8 space-y-8">
                    {sections.testimonials.map((testimonial) => (
                      <blockquote key={testimonial.name} className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm">
                        <p className="text-base text-slate-700">“{testimonial.quote}”</p>
                        <footer className="mt-4 text-sm font-medium text-slate-900">
                          {testimonial.name}
                          <span className="ml-2 text-slate-500">— {testimonial.role}</span>
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                  <p className="mt-8 text-xs text-slate-500">
                    ISI maintains non-disclosure agreements with all clients. Testimonials published with express permission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="insights" className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl bg-[#1C1A1A] px-8 py-12 text-white shadow-[0_40px_80px_-60px_rgba(0,0,0,0.7)]">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#d8a4a5]">
                  ISI Briefings
                </span>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                  Insights that prepare you for what regulators will ask next
                </h2>
                <p className="mt-4 max-w-2xl text-base text-white/70">
                  Subscribe to quarterly analysis on tax reform, ESG reporting, IPO readiness, and other shifts impacting growth-stage companies.
                </p>
              </div>
              <form className="flex w-full max-w-md flex-col gap-4">
                <label htmlFor="email" className="sr-only">
                  Work email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Work email"
                  className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#85080a] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#a60a0d]"
                >
                  Get the briefing
                </button>
              </form>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-10 shadow-[0_30px_70px_-50px_rgba(133,8,10,0.6)] lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#85080a]">
                Let’s Talk
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Align your finance function with growth acceleration
              </h2>
              <p className="mt-4 text-base text-slate-600">
                Share your priorities and we’ll assemble a bespoke engagement roadmap spanning accounting, compliance, and strategic advisory.
              </p>
              <div className="mt-10 space-y-6 text-sm text-slate-600">
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a href="mailto:partners@isiaccounting.com" className="mt-1 inline-flex items-center gap-2 text-[#85080a]">
                    partners@isiaccounting.com
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Headquarters</p>
                  <p className="mt-1">1810 Capital Crescent, Suite 540<br />San Francisco, CA 94111</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Office Hours</p>
                  <p className="mt-1">Monday to Friday — 8:00 AM to 6:00 PM PT</p>
                </div>
              </div>
            </div>
            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Jordan Blake"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#85080a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="company">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    required
                    placeholder="Company name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#85080a] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor="email-contact">
                  Work email
                </label>
                <input
                  id="email-contact"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#85080a] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor="message">
                  What challenges can we help solve?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Share goals, timelines, or specific compliance milestones."
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#85080a] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#85080a] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#8F0D2B]"
              >
                Submit inquiry
              </button>
              <p className="text-xs text-slate-500">
                By submitting this form you consent to receive communications from ISI. You may unsubscribe at any time.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center text-sm text-slate-600 sm:flex-row">
          <p className="font-medium text-slate-700">© {new Date().getFullYear()} ISI Accounting Group. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-slate-900">
              Services
            </a>
            <a href="#approach" className="hover:text-slate-900">
              Our Approach
            </a>
            <a href="#insights" className="hover:text-slate-900">
              Insights
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
