import { About } from "../components/About";
import { BooksLibrary } from "../components/BooksLibrary";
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
      <BooksLibrary/>
      <Contact/>
      <Footer/>
    </>
  );
}
