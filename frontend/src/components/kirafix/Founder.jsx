import { Award, Mic, Users, Building2, GraduationCap, ArrowUpRight } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "Top 10 Chief Learning Officer, 2023",
    body: "CEO Insights Magazine",
  },
  {
    icon: Mic,
    title: "Guest Entrepreneur, Startup Caffe (Mar '26)",
    body: "Podcast feature",
  },
  {
    icon: Users,
    title: "HerKey Speaker",
    body: "AI for women professionals & leadership",
  },
  {
    icon: Building2,
    title: "Founding Council Member, WICCI India",
    body: "Women's Indian Chamber of Commerce & Industry",
  },
  {
    icon: GraduationCap,
    title: "NSRCEL Women Startup Program, IIM Bangalore",
    body: "Foundations of Entrepreneurship, Mar '25",
  },
  {
    icon: Award,
    title: "IICA Certified Independent Director",
    body: "Stepping up to Board roles",
  },
];

export default function Founder() {
  return (
    <section
      id="founder"
      data-testid="founder-section"
      className="py-20 md:py-28 bg-brand-charcoal text-white relative overflow-hidden"
    >
      {/* Ambient orange glow */}
      <div
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(closest-side, hsl(20 96% 55% / 0.55), transparent)" }}
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(closest-side, hsl(20 96% 60% / 0.4), transparent)" }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-orange font-bold">
            Founder
          </p>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Seema Bassi.
            <span className="block text-white/80 text-2xl md:text-3xl font-extrabold mt-3">
              Leading a global bench of{" "}
              <span className="text-brand-orange">Solutions Advisers</span> & AI Solutions Architects.
            </span>
          </h2>
          <p className="mt-6 text-white/75 text-base md:text-lg leading-relaxed">
            A Learning Leader and Consultant with global experience across Fortune 500s — GE Capital, Aviva Life Insurance, British Telecom, Rio Tinto. Passionate about women in business, AI-first workplaces, and building the most modern & innovative solutions for the enterprise.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/seemabassi-hopper"
              target="_blank"
              rel="noreferrer"
              data-testid="founder-linkedin"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-brand-charcoal font-semibold hover:bg-brand-orange hover:text-white transition"
            >
              LinkedIn <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/seemabassi999"
              target="_blank"
              rel="noreferrer"
              data-testid="founder-instagram"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white font-semibold hover:border-brand-orange hover:text-brand-orange transition"
            >
              @seemabassi999 <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((h, i) => (
              <div
                key={h.title}
                data-testid={`founder-highlight-${i}`}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-brand-orange/60 hover:bg-white/[0.08] transition"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-brand-orange/15 text-brand-orange border border-brand-orange/25">
                  <h.icon className="w-5 h-5" />
                </div>
                <div className="mt-4 font-display font-bold text-white leading-snug">
                  {h.title}
                </div>
                <div className="mt-1 text-sm text-white/65">{h.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
