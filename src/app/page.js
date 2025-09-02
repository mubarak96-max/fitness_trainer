import Hero from "../components/sections/Hero";
import ServicesOverview from "../components/sections/ServicesOverview";
import CertificationBadges from "../components/sections/CertificationBadges";
import SuccessMetrics from "../components/sections/SuccessMetrics";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import CTA from "../components/sections/CTA";

export const metadata = {
  title: "Dubai Personal Trainer - Premium Fitness Training | FitTrainer Pro",
  description: "Elite personal training in Dubai Marina. Professional fitness coaching with proven results. Book your consultation today.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <CertificationBadges />
      <SuccessMetrics />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
