import Nav        from "@/components/layout/Nav";
import Footer     from "@/components/layout/Footer";
import Hero       from "@/components/sections/Hero";
import Work       from "@/components/sections/Work";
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
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
