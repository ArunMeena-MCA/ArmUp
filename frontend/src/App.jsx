import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useActiveSection } from "./hooks/useActiveSection";
import { useSiteContent } from "./hooks/useSiteContent";
import { useTheme } from "./hooks/useTheme";
import { startTracking, trackSection } from "./lib/track";
import AuroraBackground from "./components/AuroraBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Team from "./components/Team";
import TechStack from "./components/TechStack";
import Partners from "./components/Partners";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { members, partners, testimonials } = useSiteContent();
  const active = useActiveSection(partners.length + testimonials.length);

  useEffect(startTracking, []);
  useEffect(() => {
    // a second on screen counts as read; scrolling straight past doesn't
    const timer = setTimeout(() => trackSection(active), 1000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-primary fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <AuroraBackground />
      <Navbar theme={theme} onToggleTheme={toggleTheme} active={active} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <Process />
        <Team members={members} />
        <TechStack />
        <Partners partners={partners} />
        <Testimonials testimonials={testimonials} />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton active={active} />
    </MotionConfig>
  );
}
