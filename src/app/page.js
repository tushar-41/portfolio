import { DockDemo } from "@/components/Dock-bottom";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

const MainPage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col gap-24 items-center dark:bg-black bg-white px-3 pb-40">
      <div className="w-full max-w-3xl md:mt-40 mt-24">
        <About />
      </div>
      <section id="experience" className="w-full max-w-3xl">
        <Experience />
      </section>
      <section id="projects" className="w-full max-w-3xl">
        <Projects />
      </section>
      <section id="skills" className="w-full max-w-3xl">
        <h2 className="text-4xl font-serif">Skills</h2>
        <Skills />
      </section>
      <section id="contact" className="w-full max-w-3xl">
        <h2 className="text-4xl font-serif tracking-tight">How to connect?</h2>
        <Contact />
      </section>
      <div className="fixed bottom-8 z-40">
        <DockDemo />
      </div>
    </div>
  );
};

export default MainPage;
