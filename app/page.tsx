import Image from "next/image";
import { profile } from "./data";
import { About } from "./components/About";
import { Companion } from "./components/Companion";
import { CopyEmail } from "./components/Contact";
import { Experience } from "./components/Experience";
import { CapLinks, Hero } from "./components/Hero";
import { Nav, NextUp } from "./components/Nav";
import { Projects } from "./components/Projects";
import { ResumeDialog } from "./components/Resume";
import { Toolbox } from "./components/Toolbox";
import { Reveal } from "./components/Reveal";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Nav />
      <main id="top">
        <Hero />
        <NextUp label="about me" href="#about" plain />
        <About />
        <NextUp label="experience" href="#experience" />
        <Experience />
        <NextUp label="projects" href="#work" plain />
        <Projects />
        <Toolbox />

        <Reveal as="section" className="section contact" id="contact" aria-labelledby="contact-title">
          <Image className="contact-heart" src="/images/aboutMe/heart.png" alt="" width={96} height={96} />
          <h2 id="contact-title" className="display-heading">
            let&apos;s <em>connect</em>
          </h2>
          <p className="contact-mail">
            <a href={`mailto:${profile.email}`} className="ink-link big">
              {profile.email}
            </a>
          </p>
          <p className="contact-actions">
            <CopyEmail />
          </p>
          <CapLinks />
        </Reveal>
      </main>

      <footer className="footer type" id="page-end">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>built with next.js, typescript &amp; a lot of stickers</span>
      </footer>

      <Companion />
      <ResumeDialog />
    </>
  );
}
