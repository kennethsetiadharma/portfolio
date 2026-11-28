import { Nav } from "@/components/Nav";
import { About } from "@/sections/About";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Videos } from "@/sections/Videos";

export default function Home() {
  return (
    <>
      {/* First Tab stop: keyboard users can jump past the hero and About
          straight to the projects. Hidden until focused. */}
      <a
        href="#work"
        className="sr-only z-[60] rounded-full bg-neutral-900 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus-visible:ring-2 focus-visible:ring-white/70"
      >
        Skip to projects
      </a>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Projects />
        <Videos />
      </main>
      <Footer />
    </>
  );
}
