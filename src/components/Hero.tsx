import { MessageCircle } from "lucide-react";
import bannermanicure from "../assets/images/lenimanicurebanner.png";
import PixQrCodeModal from "./QrCodePix";
import { useState } from "react";

const Hero = () => {
  const [openPix, setOpenPix] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-20 pb-16 md:pt-32 md:pb-24 flex items-center justify-center bg-brand-light/30 overflow-hidden"
    >
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0 z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight mb-6">
            Realce a beleza das <br />
            <span className="text-brand-primary">suas mãos</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
            Cuidado, delicadeza e arte em cada detalhe. Transforme suas unhas
            com quem entende de elegância e bem-estar.
          </p>
          <div className="flex flex-col gap-4 justify-center md:justify-start items-center md:items-start">
            {/* Linha de cima */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <a
                href="https://wa.me/5521981872757"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageCircle size={20} />
                Agendar via WhatsApp
              </a>

              <a
                href="#services"
                className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full text-lg font-medium hover:bg-gray-50 transition-colors text-center"
              >
                Ver Tabela de Preços
              </a>
            </div>

            {/* Botão de baixo */}
            <button
              onClick={() => setOpenPix(true)}
              className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white rounded-full text-lg font-medium hover:bg-green-700 transition-all shadow-lg hover:shadow-xl"
            >
              Pagar via Pix
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500 border-4 border-white">
            <img
              src={bannermanicure}
              alt="Manicure aplicando esmalte"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-primary/10 rounded-full blur-xl -z-10"></div>
        </div>
      </div>
      <PixQrCodeModal isOpen={openPix} onClose={() => setOpenPix(false)} />
    </section>
  );
};

export default Hero;
