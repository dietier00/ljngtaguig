import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

import Hero from "@/components/sections/Hero";
import AboutPrev from "@/components/sections/AboutPrev";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Dyter LJ Federiz Portfolio",
  description:
    "Dyter LJ Federiz's portfolio featuring web development, UI/UX design, data analytics, SQL, projects, and experience.",
};

export default function Home() {

  return (
    <div
      className="relative min-h-screen bg-zinc-50 text-zinc-950 dark:bg-black dark:text-white"
    >

      <Navbar />

      <main className="relative">
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <AboutPrev />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="skills">
          <Skills />
        </section>

      </main>

      <Footer />
    </div>
  );
}