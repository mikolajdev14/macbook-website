import { Bento } from "@/components/sections/Bento";
import { Configure } from "@/components/sections/Configure";
import { Display } from "@/components/sections/Display";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Intelligence } from "@/components/sections/Intelligence";
import { Nav } from "@/components/sections/Nav";
import { ProApps } from "@/components/sections/ProApps";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed start-4 top-4 z-50 rounded-full bg-foreground px-5 py-3 text-sm text-[#060607] focus:not-sr-only"
      >
        Skip to main content
      </a>

      <Nav />

      <main id="main-content" className="flex-1">
        <Hero />
        <Display />
        <ProApps />
        <Intelligence />
        <Bento />
        <Configure />
      </main>

      <Footer />
    </>
  );
}
