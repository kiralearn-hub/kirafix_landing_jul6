import Nav from "@/components/kirafix/Nav";
import Hero from "@/components/kirafix/Hero";
import PainPoints from "@/components/kirafix/PainPoints";
import TrustedBy from "@/components/kirafix/TrustedBy";
import Concept from "@/components/kirafix/Concept";
import Services from "@/components/kirafix/Services";
import Framework from "@/components/kirafix/Framework";
import Founder from "@/components/kirafix/Founder";
import ContactSection from "@/components/kirafix/ContactSection";
import Footer from "@/components/kirafix/Footer";

export default function KiraFixLanding() {
  return (
    <main data-testid="kirafix-landing" className="bg-white text-brand-charcoal">
      <Nav />
      <PainPoints />
      <Hero />
      <TrustedBy />
      <Concept />
      <Services />
      <Framework />
      <Founder />
      <ContactSection />
      <Footer />
    </main>
  );
}
