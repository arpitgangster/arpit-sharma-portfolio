import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Publications from "@/components/publications/Publications";
import Contact from "@/components/contact/Contact";
import Education from "@/components/education/Education";
import Scene from "@/components/three/Scene";
import AuroraBackground from "@/components/background/AuroraBackground";
import CursorGlow from "@/components/cursor/CursorGlow";
import Loader from "@/components/loader/Loader";
import GridBackground from "@/components/background/GridBackground";
import Assistant from "@/components/assistant/Assistant";
import CommandPalette from "@/components/command/CommandPalette";
import BootLoader from "@/components/boot/BootLoader";
import ScrollProgress from "@/components/layout/ScrollProgress";

export default function Home() {
  return (
    <>
      <BootLoader />
      <ScrollProgress />
      <Loader />
      <CursorGlow />
      <AuroraBackground />
      <GridBackground />
      <Scene />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Publications />
      <Contact />
      <Assistant />
      <CommandPalette />
    </>
  );
}