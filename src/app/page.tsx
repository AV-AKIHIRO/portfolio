import CursorGlow from "@/components/ui/CursorGlow";
import Nav from "@/components/layout/Nav";
import SidePanel from "@/components/layout/SidePanel";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Nav />

      <main>
        {/* Full-viewport hero */}
        <Hero />

        {/* Two-column sticky layout */}
        <div className="max-w-7xl mx-auto lg:flex lg:gap-0">
          {/* Left sticky panel — desktop only */}
          <div className="hidden lg:block lg:w-[35%] flex-shrink-0">
            <SidePanel />
          </div>

          {/* Right scrollable content */}
          <div className="lg:w-[65%] min-w-0">
            <About />
            <Skills />
            <Projects />
            <Education />
            <Achievements />
            <Contact />
          </div>
        </div>
      </main>
    </>
  );
}
