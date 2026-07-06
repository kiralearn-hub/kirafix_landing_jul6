import { AlertTriangle, TrendingDown, Users, Clock, Target } from "lucide-react";

const PAINS = [
  {
    icon: TrendingDown,
    stat: "20-30%",
    label: "Revenue at risk",
    body: "when frontline capability lags market shifts &mdash; and no one is naming it.",
  },
  {
    icon: Users,
    stat: "1 in 3",
    label: "Employees disengaged",
    body: "quietly checked-out managers costing you retention, productivity and CX.",
  },
  {
    icon: Clock,
    stat: "70%",
    label: "Training that doesn&rsquo;t transfer",
    body: "programs that tick the L&amp;D box but never move business KPIs.",
  },
  {
    icon: Target,
    stat: "6-9 months",
    label: "Wasted on the wrong fix",
    body: "when the diagnosis was shallow &mdash; and the root cause was cultural or capability, not tools.",
  },
];

export default function PainPoints() {
  return (
    <section
      id="why-now"
      data-testid="painpoints-section"
      className="pt-28 md:pt-36 pb-20 md:pb-24 bg-brand-charcoal text-white relative overflow-hidden"
    >
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[520px] rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(closest-side, hsl(20 96% 55% / 0.5), transparent)" }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-orange/40 bg-brand-orange/10 text-brand-orange text-[11px] font-bold tracking-[0.18em] uppercase">
              <AlertTriangle className="w-3.5 h-3.5" />
              The Silent Cost of Not Acting
            </div>
            <h2 className="mt-4 font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              The gaps you keep{" "}
              <span className="text-brand-orange">tolerating</span> are the ones{" "}
              <span className="text-brand-orange">bleeding</span> your P&amp;L.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-white/75 text-lg leading-relaxed">
              Most organizations know something is off. Very few can name it precisely. Fewer still fix it before the market forces their hand.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {PAINS.map((p, i) => (
            <div
              key={p.label}
              data-testid={`pain-card-${i}`}
              className="p-6 md:p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-orange/60 hover:bg-white/[0.08] transition backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-brand-orange/15 text-brand-orange border border-brand-orange/25">
                  <p.icon className="w-5 h-5" />
                </div>
                <div className="font-display font-black text-brand-orange text-3xl md:text-4xl leading-none">
                  {p.stat}
                </div>
              </div>
              <div
                className="mt-5 font-display font-extrabold text-white leading-snug"
                dangerouslySetInnerHTML={{ __html: p.label }}
              />
              <div className="mt-1 h-[2px] w-8 rounded-full bg-brand-orange" />
              <p
                className="mt-3 text-sm text-white/70 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: p.body }}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 p-6 md:p-7 rounded-2xl bg-brand-orange text-white">
          <div className="font-display font-black text-2xl md:text-3xl leading-tight">
            If it&rsquo;s not fixed, it&rsquo;s not free &mdash; it&rsquo;s just deferred.
          </div>
          <a
            href="#contact"
            data-testid="painpoints-cta"
            className="ml-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-brand-charcoal font-semibold hover:bg-brand-charcoal hover:text-white transition whitespace-nowrap"
          >
            Get a Gap Diagnosis
          </a>
        </div>
      </div>
    </section>
  );
}
