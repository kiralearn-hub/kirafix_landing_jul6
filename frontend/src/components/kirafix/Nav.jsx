import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const LINKS = [
  { href: "#concept", label: "Concept" },
  { href: "#services", label: "Services" },
  { href: "#framework", label: "Framework" },
  { href: "#founder", label: "Founder" },
  { href: "#trusted", label: "Trusted By" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-black/5 shadow-sm"
          : "bg-white/75 backdrop-blur-md border-b border-black/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" data-testid="nav-brand" className="flex items-center gap-3">
          <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-charcoal text-white font-display font-black text-lg">
            <span className="text-brand-orange">K</span>
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-extrabold tracking-tight text-brand-charcoal text-sm">
              KiraFix<span className="text-brand-orange">™</span> Innovation Labs
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-brand-slate">
              by Hopper Modern
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-brand-graphite hover:text-brand-charcoal link-sweep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            data-testid="nav-cta"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-orange transition-colors"
          >
            Talk to an Expert
            <ArrowRight className="w-4 h-4" />
          </a>
          <button
            data-testid="nav-menu-toggle"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 text-brand-charcoal"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-white border-t border-black/5 px-6 py-4 space-y-3"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-brand-charcoal font-medium py-1"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex mt-2 items-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal text-white text-sm font-semibold"
          >
            Talk to an Expert <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
