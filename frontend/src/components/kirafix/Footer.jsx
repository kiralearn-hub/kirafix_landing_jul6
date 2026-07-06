import { Phone, Mail, Globe, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-brand-charcoal text-white/80"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-white text-brand-charcoal flex items-center justify-center font-display font-black">
              <span className="text-brand-orange">K</span>
            </span>
            <span className="font-display font-extrabold text-white text-lg">
              KiraFix<span className="text-brand-orange">™</span> Innovation Labs
            </span>
          </div>
          <p className="mt-5 text-white/70 max-w-md">
            A launch by Hopper AI Modern Innovative Solutions. We fix the pressing organizational challenges that quietly cost you revenue — with Human&nbsp;+&nbsp;AI solutions built for the modern workplace.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.24em] text-brand-orange font-bold">
            Explore
          </div>
          <ul className="mt-4 space-y-2">
            {[
              ["Concept", "#concept"],
              ["Services", "#services"],
              ["Framework", "#framework"],
              ["Founder", "#founder"],
              ["Trusted By", "#trusted"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <a
                  href={h}
                  className="hover:text-brand-orange transition"
                  data-testid={`footer-link-${l.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.24em] text-brand-orange font-bold">
            Reach us
          </div>
          <ul className="mt-4 space-y-3">
            <li>
              <a href="tel:+918929360343" className="flex items-center gap-3 hover:text-brand-orange transition">
                <Phone className="w-4 h-4" /> +91 89293 60343
              </a>
            </li>
            <li>
              <a href="mailto:seemab@hoppermodern.com" className="flex items-center gap-3 hover:text-brand-orange transition">
                <Mail className="w-4 h-4" /> seemab@hoppermodern.com
              </a>
            </li>
            <li>
              <a href="https://www.hoppermodern.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-brand-orange transition">
                <Globe className="w-4 h-4" /> www.hoppermodern.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/seemabassi-hopper" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-brand-orange transition">
                <Linkedin className="w-4 h-4" /> in/seemabassi-hopper
              </a>
            </li>
            <li>
              <a href="https://instagram.com/seemabassi999" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-brand-orange transition">
                <Instagram className="w-4 h-4" /> @seemabassi999
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-white/55">
          <div>© {new Date().getFullYear()} Hopper AI Modern Innovative Solutions. All rights reserved.</div>
          <div className="text-xs uppercase tracking-[0.22em]">
            Innovate · Transform · Perform
          </div>
        </div>
      </div>
    </footer>
  );
}
