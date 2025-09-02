import Hero from "../components/sections/Hero";
import ServicesOverview from "../components/sections/ServicesOverview";
import Testimonials from "../components/sections/Testimonials";
import CTA from "../components/sections/CTA";

export const metadata = {
  title: "FitTrainer Pro - Transform Your Body & Life with Professional Personal Training",
  description: "Achieve your fitness goals with personalized training programs. Professional guidance, proven results, lasting transformation. Book your free consultation today.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Testimonials />
      <CTA />
    </>
  );
}
