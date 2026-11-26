"use client";

import ThemeSection from "./ThemeSection";
import Thread from "./about/Thread";

export default function Closing() {
  return (
    <>
      <ThemeSection theme="light" id="contact" label="Contact" className="px-6 pt-[clamp(100px,14vw,200px)] text-center">
        <p className="landing-label mb-4 text-night/60">Contact</p>
        <h2 className="mx-auto mb-10 max-w-[760px] text-[clamp(30px,4.6vw,64px)] [text-wrap:balance]">
          Got something complicated? Let&rsquo;s make it hold.
        </h2>
        <a
          href="mailto:harsh.solanki17@gmail.com"
          className="inline-block rounded-[10px] border-2 border-night bg-cream px-10 py-5 font-serif text-[clamp(20px,2.4vw,30px)] shadow-[6px_6px_0_#252222] transition-[transform,box-shadow] duration-150 ease-out active:translate-x-[3px] active:translate-y-[3px] active:shadow-[3px_3px_0_#252222] [@media(hover:hover)]:hover:-translate-x-[2px] [@media(hover:hover)]:hover:-translate-y-[2px] [@media(hover:hover)]:hover:shadow-[8px_8px_0_#252222]"
        >
          Let&rsquo;s work together
        </a>
        <p className="mt-6 font-sans text-sm text-night/60">Based in Pune. Open to Design Director, Principal and Lead roles in London and the EU.</p>
        <div className="mt-[clamp(60px,9vw,120px)] flex justify-center">
          <div className="-mb-[2px]">
            <Thread />
          </div>
        </div>
      </ThemeSection>
      <footer className="relative z-10 bg-night px-6 py-16 text-cream">
        <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <p className="font-serif text-3xl">Harsh Solanki</p>
          <nav aria-label="This site">
            <p className="landing-label mb-4 text-cream/50">This site</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="#work" className="hover:text-vermilion">Work</a></li>
              <li><a href="#lead" className="hover:text-vermilion">How I lead</a></li>
              <li><a href="#do" className="hover:text-vermilion">What I do</a></li>
            </ul>
          </nav>
          <nav aria-label="Case studies">
            <p className="landing-label mb-4 text-cream/50">Case studies</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="/work/search" className="hover:text-vermilion">Search</a></li>
              <li><a href="/work/restriction-profiles" className="hover:text-vermilion">Restriction profiles</a></li>
              <li><a href="/work/fleet-manager" className="hover:text-vermilion">Fleet manager app</a></li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <p className="landing-label mb-4 text-cream/50">Elsewhere</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="https://www.linkedin.com/in/harshsolanki-hs/" target="_blank" rel="noopener noreferrer" className="hover:text-vermilion">LinkedIn</a></li>
              <li><a href="/HarshSolanki_Resume.pdf" download className="hover:text-vermilion">Résumé</a></li>
              <li><a href="mailto:harsh.solanki17@gmail.com" className="hover:text-vermilion">Email</a></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-12 max-w-[1180px] font-sans text-xs text-cream/45">
          © {new Date().getFullYear()} Harsh Solanki
        </p>
      </footer>
    </>
  );
}
