import { MessageCircle, QrCode, Sparkles, ShieldCheck } from "lucide-react";
import bannermanicure from "../assets/images/lenimanicurebanner.jpg";
import PixQrCodeModal from "./QrCodePix";
import { useState } from "react";
import { contact } from "../data/content";

const Hero = () => {
  const [openPix, setOpenPix] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Fundo decorativo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-light blur-3xl opacity-70" />
        <div className="absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-nude blur-3xl opacity-60" />
      </div>

      <div className="relative container mx-auto max-w-6xl px-4 grid items-center gap-14 md:grid-cols-2">
        <div className="text-center md:text-left animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark backdrop-blur">
            <Sparkles size={14} className="text-gold" />
            Atendimento com hora marcada
          </span>

          <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-ink">
            Realce a beleza das{" "}
            <span className="italic text-brand-primary">suas mãos</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-ink/70 max-w-lg mx-auto md:mx-0">
            Cuidado, delicadeza e arte em cada detalhe. Unhas, depilação e
            cabelos com quem entende de elegância e bem-estar.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={20} />
              Agendar via WhatsApp
            </a>
            <a href="#services" className="btn-outline">
              Ver Tabela de Preços
            </a>
          </div>

          <button
            onClick={() => setOpenPix(true)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-primary"
          >
            <QrCode size={18} />
            Pagar via Pix
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-md animate-fade-up [animation-delay:200ms]">
          {/* Moldura em arco */}
          <div className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] border border-gold/50" />
          <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] shadow-2xl shadow-brand-dark/20">
            <img
              src={bannermanicure}
              alt="Leni realizando atendimento de manicure"
              className="aspect-[4/5] w-full object-cover object-bottom"
            />
          </div>

          {/* Selos flutuantes */}
          <div className="absolute -left-4 bottom-12 md:-left-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl animate-float">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand-primary">
              <ShieldCheck size={20} />
            </span>
            <div className="text-left">
              <p className="text-sm font-bold text-ink">100% esterilizado</p>
              <p className="text-xs text-ink/60">Segurança em cada detalhe</p>
            </div>
          </div>
          <div className="absolute -right-2 top-16 md:-right-8 rounded-2xl bg-brand-dark px-5 py-4 text-center text-white shadow-xl animate-float [animation-delay:1.5s]">
            <p className="font-serif text-3xl font-bold leading-none">10+</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-white/80">
              anos de
              <br />
              experiência
            </p>
          </div>
        </div>
      </div>
      <PixQrCodeModal isOpen={openPix} onClose={() => setOpenPix(false)} />
    </section>
  );
};

export default Hero;
