import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
