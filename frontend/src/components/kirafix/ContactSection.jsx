import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Phone, Mail, Globe, Instagram, Linkedin, Loader2, ArrowRight, CheckCircle2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please share your name, email and message.");
      return;
    }
    try {
      setLoading(true);
      await axios.post(`${API}/leads`, form);
      setSuccess(true);
      setForm({ name: "", email: "", company: "", role: "", phone: "", message: "" });
      toast.success("Thank you! Seema's team will reach out shortly.");
    } catch (err) {
      const detail = err?.response?.data?.detail?.[0]?.msg || "Something went wrong. Please try email or phone below.";
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-fade opacity-60" aria-hidden />
      <div
        className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full blur-3xl opacity-25"
        style={{ background: "radial-gradient(closest-side, hsl(20 96% 55% / 0.55), transparent)" }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
        {/* Left copy + contact channels */}
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-orange-deep font-bold">
            Talk to an Expert
          </p>
          <h2 className="mt-3 font-display font-black text-4xl md:text-5xl lg:text-6xl text-brand-charcoal leading-[1.05]">
            One call.{" "}
            <span className="text-brand-orange">One diagnosis.</span> A clearer path.
          </h2>
          <p className="mt-5 text-lg text-brand-graphite">
            Book a 30-minute call with Seema Bassi and the KiraFix Solutions team. You&rsquo;ll leave with a named root cause, a shortlist of interventions, and an honest read on ROI &mdash; whether or not you engage us.
          </p>

          <ul className="mt-6 space-y-2 text-brand-graphite">
            {[
              "No pitch deck &mdash; a working diagnostic conversation.",
              "You&rsquo;ll see how AI can shorten your fix cycle by 40&ndash;60%.",
              "Reply within 1 business day, direct from the founding team.",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                <span dangerouslySetInnerHTML={{ __html: t }} />
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4">
            <ContactRow
              icon={Phone}
              href="tel:+918929360343"
              label="Call us"
              value="+91 89293 60343"
              testId="contact-phone"
            />
            <ContactRow
              icon={Mail}
              href="mailto:seemab@hoppermodern.com"
              label="Email"
              value="seemab@hoppermodern.com"
              testId="contact-email"
            />
            <ContactRow
              icon={Globe}
              href="https://www.hoppermodern.com"
              label="Website"
              value="www.hoppermodern.com"
              testId="contact-website"
              external
            />
            <ContactRow
              icon={Linkedin}
              href="https://www.linkedin.com/in/seemabassi-hopper"
              label="LinkedIn"
              value="in/seemabassi-hopper"
              testId="contact-linkedin"
              external
            />
            <ContactRow
              icon={Instagram}
              href="https://instagram.com/seemabassi999"
              label="Instagram"
              value="@seemabassi999"
              testId="contact-instagram"
              external
            />
          </div>
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <div className="relative rounded-3xl bg-white border border-black/10 p-6 md:p-10 shadow-[0_40px_80px_-50px_rgba(20,20,30,0.35)]">
            {success ? (
              <div className="text-center py-10" data-testid="contact-success">
                <div className="mx-auto w-14 h-14 rounded-full bg-orange-50 text-brand-orange flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="mt-5 font-display font-extrabold text-2xl text-brand-charcoal">
                  Message received.
                </h3>
                <p className="mt-3 text-brand-graphite max-w-md mx-auto">
                  Thank you for reaching out to KiraFix Innovation Labs. Seema&rsquo;s team will be in touch within 1 business day.
                </p>
                <button
                  className="mt-6 inline-flex items-center gap-2 text-brand-orange font-semibold link-sweep"
                  onClick={() => setSuccess(false)}
                  data-testid="contact-send-another"
                >
                  Send another message <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" data-testid="contact-form">
                <div className="grid md:grid-cols-2 gap-5">
                  <Field
                    label="Your Name *"
                    testId="input-name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Priya Sharma"
                    required
                  />
                  <Field
                    label="Work Email *"
                    testId="input-email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="priya@company.com"
                    required
                  />
                  <Field
                    label="Company"
                    testId="input-company"
                    value={form.company}
                    onChange={update("company")}
                    placeholder="Acme Corp"
                  />
                  <Field
                    label="Role"
                    testId="input-role"
                    value={form.role}
                    onChange={update("role")}
                    placeholder="CHRO / L&D Head / COO"
                  />
                </div>
                <Field
                  label="Phone (optional)"
                  testId="input-phone"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+91 XXXXX XXXXX"
                />
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-brand-slate">
                    What organizational gap is costing you the most? *
                  </label>
                  <textarea
                    data-testid="input-message"
                    value={form.message}
                    onChange={update("message")}
                    required
                    rows={4}
                    placeholder="Tell us the pressing challenge you would like KiraFix to help fix..."
                    className="mt-2 w-full px-4 py-3 rounded-xl border border-black/10 bg-white text-brand-charcoal placeholder:text-brand-slate/70 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="contact-submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-charcoal text-white font-semibold hover:bg-brand-orange transition disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Talk to an Expert
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-xs text-brand-slate">
                  We reply within 1 business day. No mailing lists, no spam — a real conversation with the founding team.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, testId, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-brand-slate">
        {label}
      </span>
      <input
        data-testid={testId}
        {...props}
        className="mt-2 w-full px-4 py-3 rounded-xl border border-black/10 bg-white text-brand-charcoal placeholder:text-brand-slate/70 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition"
      />
    </label>
  );
}

function ContactRow({ icon: Icon, href, label, value, testId, external }) {
  return (
    <a
      href={href}
      data-testid={testId}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group flex items-center gap-4 p-4 rounded-2xl border border-black/8 bg-white hover:border-brand-orange hover:shadow-md transition"
    >
      <div className="w-10 h-10 rounded-lg bg-orange-50 border border-brand-orange/20 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="text-xs uppercase tracking-widest text-brand-slate">{label}</div>
        <div className="font-semibold text-brand-charcoal">{value}</div>
      </div>
      <ArrowRight className="w-4 h-4 text-brand-slate group-hover:text-brand-orange group-hover:translate-x-1 transition" />
    </a>
  );
}
