import { Puzzle, Lightbulb, TrendingUp, BrainCircuit, Target } from "lucide-react";

const CONCEPT_IMG =
  "https://customer-assets.emergentagent.com/job_8987cec4-f228-411c-abcb-e4540a9f21de/artifacts/jde3593i_kirfix%20ver3.png";

const PILLARS = [
  {
    icon: Puzzle,
    title: "Problem–Solution Fit",
    body: "We solve real business problems, not just deliver programs.",
  },
  {
    icon: Lightbulb,
    title: "Tailored Solution Architecture",
    body: "Innovative solutions designed for measurable impact.",
  },
  {
    icon: TrendingUp,
    title: "Transformation Focus",
    body: "We drive cultural, behavioural and performance transformation.",
  },
  {
    icon: BrainCircuit,
    title: "Solutions Created with AI",
    body: "Adaptive, personalized and intelligent experiences.",
  },
  {
    icon: Target,
    title: "End-to-End Partnership",
    body: "From diagnostics to design, implementation and impact.",
  },
];

export default function Concept() {
  return (
    <section
      id="concept"
      data-testid="concept-section"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
            The Concept
          </p>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl lg:text-6xl text-brand-charcoal leading-[1.05]">
            We don&rsquo;t sell training. We{" "}
            <span className="text-brand-orange">close performance gaps</span> &mdash; measured in your P&amp;L.
          </h2>
          <p className="mt-6 text-lg text-brand-graphite">
            <strong className="text-brand-charcoal">KiraFix Innovation Labs</strong> starts with a 360&deg; Organizational Gap Analysis to name the real root cause &mdash; capability, cultural, or systemic. Then we architect an incisive, Human&nbsp;+&nbsp;AI intervention (mostly digital, always modern) engineered to move the number in <strong className="text-brand-charcoal">one quarter, not one year</strong>.
          </p>
        </div>

        {/* Framework showcase image */}
        <div className="mt-14 rounded-3xl overflow-hidden border border-black/10 bg-brand-mist/40 shadow-[0_40px_80px_-50px_rgba(20,20,30,0.35)]">
          <img
            src={CONCEPT_IMG}
            alt="KiraFix Innovation Labs — Concept Framework"
            data-testid="concept-image"
            className="w-full h-auto"
          />
        </div>

        {/* Pillars */}
        <div className="mt-16">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
            What Sets KiraFix Innovation Labs Apart
          </p>
          <h3 className="mt-3 font-display font-extrabold text-2xl md:text-3xl text-brand-charcoal max-w-2xl">
            Five commitments that redefine what an organizational solution should be.
          </h3>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {PILLARS.map((p, i) => (
              <div
                key={p.title}
                data-testid={`pillar-${i}`}
                className="group relative p-6 rounded-2xl bg-white border border-black/8 lift"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-orange-50 text-brand-orange border border-brand-orange/25">
                  <p.icon className="w-5 h-5" />
                </div>
                <div className="mt-4 font-display font-bold text-brand-charcoal leading-snug uppercase tracking-wide text-sm">
                  {p.title}
                </div>
                <div className="mt-2 h-[2px] w-8 bg-brand-orange rounded-full" />
                <p className="mt-3 text-sm text-brand-graphite leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Purpose strip */}
        <div className="mt-14 rounded-2xl bg-brand-charcoal text-white px-6 md:px-10 py-6 md:py-7 flex flex-col md:flex-row md:items-center md:gap-6">
          <div className="inline-flex items-center gap-2 text-brand-orange font-display font-bold uppercase tracking-widest text-sm">
            🎯 Our purpose is simple
          </div>
          <p className="mt-2 md:mt-0 text-white/85 text-base md:text-lg leading-relaxed">
            To help organizations transform performance and create lasting impact through innovative solutions created with AI.
          </p>
        </div>
      </div>
    </section>
  );
}
