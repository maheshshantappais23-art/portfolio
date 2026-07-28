"use client";

import { useState } from "react";
import { Loader } from "@/components/loader";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgressBar, ScrollToTopButton } from "@/components/scroll-widgets";
import { Navbar } from "@/components/navbar";
import { CommandPalette } from "@/components/command-palette";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <ScrollToTopButton />
    </>
  );
}
