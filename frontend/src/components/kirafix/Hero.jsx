import { ArrowRight, Phone, Sparkles, TrendingDown } from "lucide-react";

const LAUNCHING_KIRAFIX =
  "https://customer-assets.emergentagent.com/job_8987cec4-f228-411c-abcb-e4540a9f21de/artifacts/713dw71d_KiraFix_Labs.jpeg";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-20 md:pt-24 pb-16 md:pb-24"
    >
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
        <div className="lg:col-span-6 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-orange/40 bg-orange-50 text-brand-orange-deep text-[11px] font-bold tracking-[0.16em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Now Launching &mdash; A Hopper Modern Venture
          </div>

          <h1 className="mt-6 font-display font-black text-brand-charcoal leading-[1.02] text-[42px] sm:text-6xl lg:text-[74px]">
            Your people aren&rsquo;t{" "}
            <span className="relative inline-block">
              <span className="relative z-10">underperforming.</span>
              <span className="absolute inset-x-0 bottom-1 h-3 md:h-4 bg-brand-orange/25 -z-0" />
            </span>
            <span className="block mt-2">Your <span className="text-brand-orange">system</span> is.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg md:text-xl text-brand-graphite leading-relaxed">
            Missed targets. Silent attrition. Leaders on autopilot. Training that goes nowhere.
            <span className="block mt-3">
              <strong className="text-brand-charcoal">KiraFix Innovation Labs</strong> is the specialist unit that diagnoses the <em>real</em> organizational gap &mdash; and ships a <strong className="text-brand-charcoal">Human&nbsp;+&nbsp;AI</strong> intervention that moves the business number in 90 days.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#concept"
              data-testid="hero-cta-primary"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange text-white font-semibold shadow-lg shadow-orange-500/20 hover:bg-brand-orange-deep transition"
            >
              See How We Fix This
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

          <div className="mt-10 flex items-center gap-3 text-sm text-brand-slate">
            <TrendingDown className="w-4 h-4 text-brand-orange" />
            <span>
              <strong className="text-brand-charcoal">Every quarter you wait,</strong> the leak grows &mdash; performance gaps compound.
            </span>
          </div>
        </div>

        {/* Right: Launching KiraFix poster */}
        <div className="lg:col-span-6 reveal reveal-delay-2">
          <div className="relative">
            <div className="absolute -top-4 -left-4 z-10 hidden md:flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-lg border border-black/5">
              <span className="w-2 h-2 rounded-full bg-brand-orange pulse-dot" />
              <span className="text-[11px] font-bold tracking-[0.16em] text-brand-charcoal uppercase">INNOVATE &middot; TRANSFORM &middot; PERFORM</span>
            </div>

            <div className="relative rounded-3xl border border-black/10 bg-white shadow-[0_40px_100px_-40px_rgba(20,20,30,0.35)] overflow-hidden">
              <img
                src={LAUNCHING_KIRAFIX}
                alt="Launching KiraFix — OD + Modern Learning + AI"
                data-testid="hero-launching-image"
                className="w-full h-auto block"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 w-24 h-24 bg-brand-orange rounded-2xl -z-10 rotate-6" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
