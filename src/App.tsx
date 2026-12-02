import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
// import Brownies from "./components/Brownies"; // seção oculta por enquanto
import Footer from "./components/Footer";
import WhatsAppBtn from "./components/WhatsAppBtn";
import { useReveal } from "./hooks/useReveal";

const App = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-blush font-sans text-ink antialiased">
      <Header />
      {/*  <ChristmasModal />*/}
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        {/* <Brownies /> */}
      </main>
      <Footer />
      <WhatsAppBtn />
    </div>
  );
};

export default App;
