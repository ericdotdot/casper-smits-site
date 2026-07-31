import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Insights } from "@/components/Insights";
import { Interests } from "@/components/Interests";
import { Looking } from "@/components/Looking";
import { Perspective } from "@/components/Perspective";
import { Profile } from "@/components/Profile";
import { Projects } from "@/components/Projects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Profile />
        <Interests />
        <Experience />
        <Projects />
        <Perspective />
        <Looking />
        <Insights />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
