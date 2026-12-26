import { ApwLabs } from "@/components/ApwLabs";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveActivity } from "@/components/LiveActivity";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { RevealObserver } from "@/components/RevealObserver";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Stack />
        <Experience />
        <ApwLabs />
        <Projects />
        <LiveActivity />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
