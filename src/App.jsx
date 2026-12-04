import { SiteProvider } from "./SiteContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Credentials from "./components/Credentials";
import Specialties from "./components/Specialties";
import About from "./components/About";
import Vision from "./components/Vision";
import Gallery from "./components/Gallery";
import Clients from "./components/Clients";
import Process from "./components/Process";
import News from "./components/News";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Overlays from "./components/Overlays";

export default function App() {
  return (
    <SiteProvider>
      <Header />
      <main id="contenido" className="min-w-0">
        <Hero />
        <Credentials />
        <Specialties />
        <About />
        <Vision />
        <Gallery />
        <Clients />
        <Process />
        <News />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <Overlays />
    </SiteProvider>
  );
}
