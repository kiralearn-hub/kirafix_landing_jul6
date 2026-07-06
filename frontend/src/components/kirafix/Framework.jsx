import { Search, Lightbulb, PencilRuler, Rocket, LineChart } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    label: "Understand",
    body: "Deep dive into business challenges and identify performance gaps.",
  },
  {
    icon: Lightbulb,
    label: "Analyze",
    body: "Use data, AI and insights to uncover the root cause and capability gaps.",
  },
  {
    icon: PencilRuler,
    label: "Design",
    body: "Create innovative, blended Performance-Based Journeys (PBL) aligned to business goals.",
  },
  {
    icon: Rocket,
    label: "Deliver",
    body: "Implement with agility — measurable learning and business outcomes.",
  },
  {
    icon: LineChart,
    label: "Measure & Impact",
    body: "Measure outcomes, ROI and drive continuous improvement.",
  },
];

const WHO = [
  "Business Unit Heads & Founders",
  "CHROs & Learning Leaders",
  "COOs & Operations Leaders",
  "Sales & Customer Experience Leaders",
];

const IMPACT = [
  "Improved productivity and performance",
  "Stronger leadership and accountability",
  "Engaged employees and better retention",
  "Delighted customers and higher loyalty",
];

export default function Framework() {
  return (
    <section
      id="framework"
      data-testid="framework-section"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
            Our Approach — KiraFix™ Framework
          </p>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl text-brand-charcoal leading-[1.05]">
            A 5-step, incisive path from{" "}
            <span className="text-brand-orange">insight to impact</span>.
          </h2>
        </div>

        {/* Steps */}
        <ol className="mt-12 grid md:grid-cols-5 gap-4 md:gap-3">
          {STEPS.map((s, idx) => (
            <li
              key={s.label}
              data-testid={`framework-step-${idx}`}
              className="relative p-6 rounded-2xl border border-black/8 bg-white lift"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-orange-50 border border-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="font-display font-black text-brand-orange text-2xl">
                  0{idx + 1}
                </div>
              </div>
              <div className="mt-4 font-display font-extrabold text-brand-charcoal uppercase tracking-wide text-sm">
                {s.label}
              </div>
              <div className="mt-1 h-[2px] w-8 bg-brand-orange rounded-full" />
              <p className="mt-3 text-sm text-brand-graphite leading-relaxed">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        {/* Split: Why + Who + Impact */}
        <div className="mt-16 grid lg:grid-cols-3 gap-5">
          <div className="p-7 rounded-2xl bg-brand-charcoal text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-brand-orange font-bold">
              Why KiraFix™ Is Different
            </p>
            <ul className="mt-4 space-y-3 text-white/85">
              {[
                "Innovative methodology — not templatic.",
                "Focus on business performance, not just learning activity.",
                "AI-driven insights for precise diagnostics and solutions.",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-2xl border border-black/10 bg-brand-mist/60">
            <p className="text-xs uppercase tracking-[0.24em] text-brand-orange-deep font-bold">
              Who We Work With
            </p>
            <ul className="mt-4 space-y-3 text-brand-graphite">
              {WHO.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-2xl border border-brand-orange/40 bg-orange-50">
            <p className="text-xs uppercase tracking-[0.24em] text-brand-orange-deep font-bold">
              The Impact We Deliver
            </p>
            <ul className="mt-4 space-y-3 text-brand-charcoal">
              {IMPACT.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
