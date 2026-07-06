import { ArrowRight, Phone, Sparkles } from "lucide-react";

const HOPPER_LOGO =
  "https://customer-assets.emergentagent.com/job_8987cec4-f228-411c-abcb-e4540a9f21de/artifacts/74t00jyh_newlogo.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-28"
    >
      {/* Backdrop patterns */}
      <div className="absolute inset-0 bg-grid-fade opacity-70" aria-hidden />
      <div
        className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(closest-side, hsl(20 96% 55% / 0.55), transparent)" }}
        aria-hidden
      />
      <div
        className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full blur-3xl opacity-25"
        style={{ background: "radial-gradient(closest-side, hsl(220 15% 30% / 0.45), transparent)" }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Copy */}
        <div className="lg:col-span-7 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-orange/40 bg-orange-50 text-brand-orange-deep text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Launching — a new venture from Hopper Modern
          </div>

          <h1 className="mt-6 font-display font-black text-brand-charcoal leading-[1.02] text-[42px] sm:text-6xl lg:text-7xl">
            KiraFix<span className="text-brand-orange">™</span> Innovation Labs.
            <span className="block text-brand-graphite text-[32px] sm:text-4xl lg:text-5xl mt-3 font-extrabold">
              Fix what is quietly costing you{" "}
              <span className="relative inline-block">
                <span className="relative z-10">revenue</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-brand-orange/25 -z-0" />
              </span>
              .
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg md:text-xl text-brand-graphite leading-relaxed">
            For global organizations facing <strong className="text-brand-charcoal">human performance and productivity gaps</strong>. We diagnose the pressing organizational problems no one else is fixing — the ones causing revenue leaks, disengagement, and quiet shutdowns — and design incisive, <strong className="text-brand-charcoal">Human&nbsp;+&nbsp;AI</strong> solutions built for the modern workplace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              data-testid="hero-cta-primary"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange text-white font-semibold shadow-lg shadow-orange-500/20 hover:bg-brand-orange-deep transition"
            >
              Talk to an Expert
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+918929360343"
              data-testid="hero-cta-call"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-brand-charcoal/20 text-brand-charcoal font-semibold hover:border-brand-orange hover:text-brand-orange transition"
            >
              <Phone className="w-4 h-4" />
              +91&nbsp;89293&nbsp;60343
            </a>
          </div>

          {/* Micro proof */}
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
            <Stat kpi="360°" label="Org Gap Analysis" />
            <Stat kpi="Human + AI" label="Solution Framework" />
            <Stat kpi="Modern" label="Workplace First" />
          </div>
        </div>

        {/* Right: Visual */}
        <div className="lg:col-span-5 reveal reveal-delay-2">
          <div className="relative">
            {/* Floating badge */}
            <div className="absolute -top-4 -left-4 z-10 hidden md:flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-lg border border-black/5">
              <span className="w-2 h-2 rounded-full bg-brand-orange pulse-dot" />
              <span className="text-xs font-semibold text-brand-charcoal">INNOVATE · TRANSFORM · PERFORM</span>
            </div>

            <div className="relative rounded-3xl border border-black/10 bg-white p-6 md:p-8 shadow-[0_30px_80px_-40px_rgba(20,20,30,0.35)]">
              <div className="rounded-2xl bg-orange-50 border border-brand-orange/20 aspect-square flex items-center justify-center p-6">
                <img
                  src={HOPPER_LOGO}
                  alt="Hopper Modern — Biz Learning Solutions"
                  data-testid="hero-hopper-logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-slate">A launch by</p>
                  <p className="font-display font-extrabold text-brand-charcoal text-xl">Hopper Modern</p>
                </div>
                <a
                  href="https://www.hoppermodern.com"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="hero-hopper-link"
                  className="text-sm font-semibold text-brand-orange link-sweep"
                >
                  hoppermodern.com
                </a>
              </div>
            </div>

            {/* Corner accent */}
            <div className="absolute -bottom-5 -right-5 w-24 h-24 bg-brand-orange rounded-2xl -z-10 rotate-6" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ kpi, label }) {
  return (
    <div>
      <div className="font-display font-black text-2xl text-brand-charcoal">{kpi}</div>
      <div className="text-xs uppercase tracking-[0.18em] text-brand-slate mt-1">{label}</div>
    </div>
  );
}
