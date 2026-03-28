import Component from "@/components/ui/portfolio-hero";
import About from "@/components/ui/about";
import Skills from "@/components/ui/skills";
import Projects from "@/components/ui/projects";
import Experience from "@/components/ui/experience";
import Contact from "@/components/ui/contact";

export default function App() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&family=Antic&display=swap"
      />
      <div className="w-full bg-black">
        <Component />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </>
  );
}
