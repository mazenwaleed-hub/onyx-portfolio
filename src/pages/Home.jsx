import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Work } from "../components/Work";

export function Home() {
  return (
    <>
      <title>HOME</title>
      <Hero />
      <About/>
      <Work />
      <Contact/>
      <Footer/>
    </>
  );
}
