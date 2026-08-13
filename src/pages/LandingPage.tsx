import "../components/landing-page/landing-page.css";
import Navbar from "../components/landing-page/Navbar";
import HeroSection from "../components/landing-page/HeroSection";
import ModulesSection from "../components/landing-page/ModulesSection";
import TechnologySection from "../components/landing-page/TechnologySection";
import AboutSection from "../components/landing-page/AboutSection";
import FooterSection from "../components/landing-page/FooterSection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ModulesSection />
      <TechnologySection />
      <AboutSection />
      <FooterSection />
    </>
  );
}