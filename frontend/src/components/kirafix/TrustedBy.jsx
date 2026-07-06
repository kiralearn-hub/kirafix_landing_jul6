import { useState } from "react";

// Attempt to load public SVG logos first; gracefully fall back to a
// professionally styled brand chip if the CDN blocks hotlinking.
const LOGOS = [
  {
    name: "GE Capital",
    display: "GE CAPITAL",
    sub: "General Electric",
    // Signature GE blue circular mark
    color: "#3F9C35",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/General_Electric_logo.svg/2560px-General_Electric_logo.svg.png",
    fontClass: "font-display font-black italic",
  },
  {
    name: "Aviva Life Insurance",
    display: "AVIVA",
    sub: "Life Insurance",
    color: "#FFD100",
    src: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Aviva_logo.svg/2560px-Aviva_logo.svg.png",
    fontClass: "font-display font-black",
  },
  {
    name: "British Telecom",
    display: "BT",
    sub: "British Telecom",
    color: "#5514B4",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/BT_logo_2019.svg/2560px-BT_logo_2019.svg.png",
    fontClass: "font-display font-black",
  },
  {
    name: "Rio Tinto",
    display: "RIO TINTO",
    sub: "Global Mining",
    color: "#D6001C",
    src: "https://upload.wikimedia.org/wikipedia/en/thumb/9/94/Rio_Tinto_logo.svg/2560px-Rio_Tinto_logo.svg.png",
    fontClass: "font-display font-black tracking-tight",
  },
];

function LogoTile({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="group flex items-center justify-center h-28 md:h-32 px-6 md:px-10 rounded-2xl bg-white border border-black/8 lift"
      data-testid={`trust-logo-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
      title={item.name}
    >
      {!failed ? (
        <img
          src={item.src}
          alt={item.name}
          onError={() => setFailed(true)}
          className="max-h-12 md:max-h-14 max-w-[180px] object-contain grayscale opacity-75 group-hover:opacity-100 group-hover:grayscale-0 transition duration-500"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-center">
          <div
            className={`${item.fontClass} text-2xl md:text-3xl leading-none tracking-tight text-brand-charcoal group-hover:text-brand-orange transition-colors duration-500`}
          >
            {item.display}
          </div>
          <div className="mt-2 text-[10px] uppercase tracking-[0.28em] text-brand-slate">
            {item.sub}
          </div>
          <div className="mt-2 h-[3px] w-8 rounded-full bg-brand-orange/70 group-hover:w-14 transition-all" />
        </div>
      )}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section
      id="trusted"
      data-testid="trusted-section"
      className="py-16 md:py-24 bg-brand-mist/60 border-y border-black/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
              Trusted By / Global Experience
            </p>
            <h2 className="mt-3 font-display font-black text-3xl md:text-4xl lg:text-5xl text-brand-charcoal leading-[1.05]">
              Fortune 500 exposure &mdash;{" "}
              <span className="text-brand-orange">at the leadership table</span>.
            </h2>
          </div>
          <p className="max-w-md text-brand-graphite">
            Our founder has led learning, capability and transformation mandates for some of the world&rsquo;s most demanding organizations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {LOGOS.map((l) => (
            <LogoTile key={l.name} item={l} />
          ))}
        </div>

        <p className="mt-6 text-xs text-brand-slate">
          Brand names shown reference the founder&rsquo;s prior professional engagements. No endorsement implied.
        </p>
      </div>
    </section>
  );
}
