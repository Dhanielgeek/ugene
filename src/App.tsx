import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-body antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
