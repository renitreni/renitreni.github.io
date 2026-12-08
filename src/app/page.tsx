// components
import { Navbar, Footer } from "@/components";

// sections
import Hero from "./hero";
import About from "./about";
import Skills from "./skills";
import Repos from "./repos";
import Activity from "./activity";
import Projects from "./projects";
import Resume from "./resume";
import ContactForm from "./contact-form";

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Repos />
      <Activity />
      <Projects />
      <Resume />
      <ContactForm />
      <Footer />
    </>
  );
}
