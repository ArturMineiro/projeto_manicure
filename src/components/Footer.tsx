import { MessageCircle, Instagram, CalendarHeart } from "lucide-react";
import { contact } from "../data/content";

const Footer = () => {
  return (
    <footer id="contact" className="bg-ink text-white/70">
      {/* Chamada para agendamento */}
      <div className="container mx-auto max-w-6xl px-4 pt-16">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-primary to-brand-dark px-8 py-10 md:px-14 shadow-2xl">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-gold/30" />
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
                Pronta para se sentir{" "}
                <span className="italic text-gold">linda?</span>
              </h2>
              <p className="mt-2 text-white/80">
                Garanta seu horário agora mesmo pelo WhatsApp.
              </p>
            </div>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blush"
            >
              <CalendarHeart size={20} />
              Agendar horário
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 pt-16 pb-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        {/* Coluna 1: A Marca Pessoal */}
        <div>
          <a href="#home" className="inline-flex items-baseline gap-2 leading-none">
            <span className="font-serif italic text-3xl font-bold text-white">
              Leni
            </span>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold">
              Manicure
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed">
            Dedicação exclusiva e atendimento personalizado para realçar sua
            beleza. Qualidade e segurança em cada detalhe.
          </p>
        </div>

        {/* Coluna 2: Contatos Diretos */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-gold font-semibold mb-4 uppercase text-xs tracking-[0.25em]">
            Fale Comigo
          </h3>
          <ul className="space-y-4">
            <li>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 group-hover:bg-green-500 transition-colors">
                  <MessageCircle size={18} />
                </span>
                <span>{contact.whatsappLabel}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 group-hover:bg-brand-primary transition-colors">
                  <Instagram size={18} />
                </span>
                <span>{contact.instagramLabel}</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Disponibilidade */}
        <div>
          <h3 className="text-gold font-semibold mb-4 uppercase text-xs tracking-[0.25em]">
            Atendimento
          </h3>
          <p className="text-sm leading-relaxed">
            Trabalho exclusivamente com hora marcada para melhor te atender.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Leni Manicure. Desenvolvido com carinho.
      </div>
    </footer>
  );
};

export default Footer;
