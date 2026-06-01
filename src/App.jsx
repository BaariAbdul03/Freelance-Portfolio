import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WorkSamples from "./components/WorkSamples";
import Projects from "./components/Projects";
import Packages from "./components/Packages";
import Trust from "./components/Trust";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    if (!window.location.hash) return;

    const scrollToHash = () => {
      const target = document.querySelector(window.location.hash);
      target?.scrollIntoView({ block: "start" });
    };

    window.requestAnimationFrame(scrollToHash);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="glow-line max-w-6xl mx-auto" />
        <Services />
        <div className="glow-line max-w-6xl mx-auto" />
        <WorkSamples />
        <div className="glow-line max-w-6xl mx-auto" />
        <Projects />
        <div className="glow-line max-w-6xl mx-auto" />
        <Packages />
        <div className="glow-line max-w-6xl mx-auto" />
        <Trust />
        <div className="glow-line max-w-6xl mx-auto" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
