import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import WhatsAppBtn from "./components/WhatsAppBtn";
import ChristmasModal from "./components/ChristmasModal";

const App = () => {
  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-stone-800">
      <Header />
      <ChristmasModal />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Footer />
      <WhatsAppBtn />
    </div>
  );
};

export default App;
