import Nav        from "@/components/layout/Nav";
import Footer     from "@/components/layout/Footer";
import Hero       from "@/components/sections/Hero";
import Work       from "@/components/sections/Work";
import HowILead   from "@/components/sections/HowILead";
import Testimonials from "@/components/sections/Testimonials";
import About      from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education  from "@/components/sections/Education";
import Contact    from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Work />
        <HowILead />
        <Testimonials />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
