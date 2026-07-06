import {
  Users,
  Activity,
  Target,
  PenTool,
  MonitorPlay,
  Award,
} from "lucide-react";

const SERVICES = [
  {
    n: "01",
    icon: Users,
    title: "Business Unit Turnaround Systems",
    body: "Create targeted learning interventions for underperforming teams, businesses or functions.",
  },
  {
    n: "02",
    icon: Activity,
    title: "Organizational Gap Analysis",
    body: "Identify organizational, capability and behavior gaps that are causing business and performance dips.",
  },
  {
    n: "03",
    icon: Target,
    title: "AI-Enabled Capability Mapping",
    body: "Map role capabilities with business KPIs using AI-driven insights and benchmarks.",
  },
  {
    n: "04",
    icon: PenTool,
    title: "Performance-Based Learning Design",
    body: "Design customized learning journeys that directly impact on-the-job performance.",
  },
  {
    n: "05",
    icon: MonitorPlay,
    title: "Digital Learning & eLearning Development",
    body: "Build engaging, elastic, accessible and ROI-driven courses for modern L&D.",
  },
  {
    n: "06",
    icon: Award,
    title: "Leadership Capability Transformation",
    body: "Develop leadership and managerial capabilities to drive revenue/ROI for all ranks.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-20 md:py-28 bg-brand-mist/50 border-y border-black/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-fade opacity-60" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
              Innovative Solutions Framework
            </p>
            <h2 className="mt-3 font-display font-black text-4xl md:text-5xl lg:text-6xl text-brand-charcoal leading-[1.05]">
              Transforming{" "}
              <span className="text-brand-orange">urgent business challenges</span>{" "}
              — with OD + Modern Learning + AI.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-brand-graphite text-lg">
              Six deep capabilities — packaged as decisive, executable interventions. Each service is diagnostic-first, evidence-led, and shipped with AI-native experiences.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              data-testid={`service-card-${i}`}
              className="group relative p-6 md:p-7 rounded-2xl bg-white border border-black/8 lift"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-brand-charcoal text-white group-hover:bg-brand-orange transition">
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="font-display font-black text-brand-mist text-4xl leading-none group-hover:text-brand-orange transition">
                  {s.n}
                </div>
              </div>
              <h3 className="mt-5 font-display font-extrabold text-brand-charcoal text-lg leading-snug">
                {s.title}
              </h3>
              <div className="mt-2 h-[2px] w-10 bg-brand-orange rounded-full" />
              <p className="mt-3 text-brand-graphite text-sm leading-relaxed">
                {s.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#contact"
            data-testid="services-cta"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-brand-charcoal text-white font-semibold hover:bg-brand-orange transition"
          >
            Not sure which fix you need? Get a free 30-min gap diagnosis &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
