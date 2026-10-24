import {
  CakeSlice,
  IceCreamCone,
  Gift,
  PartyPopper,
  MessageCircle,
  CalendarClock,
} from "lucide-react";
import brownieSorvete from "../assets/images/brownie-sorvete.jpg";
import { brownies, whatsappWithText, type Brownie } from "../data/content";

const icons = [CakeSlice, IceCreamCone, Gift, PartyPopper];

const Brownies = () => {
  return (
    <section
      id="brownies"
      className="relative py-24 bg-cocoa-light overflow-hidden"
    >
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-cocoa/10 blur-3xl" />

      <div className="relative container mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="reveal text-center md:text-left">
            <span className="section-eyebrow">Feito em casa</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold leading-tight text-cocoa">
              Brownies da <span className="italic text-gold">Leni</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cocoa/75">
              Além de cuidar da sua beleza, a Leni também prepara brownies
              caseiros, feitos com chocolate de verdade e o mesmo carinho de
              sempre. Perfeitos para adoçar o seu dia ou presentear alguém
              especial.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-cocoa">
              <CalendarClock size={16} className="text-gold" />
              Sob encomenda. Consulte a disponibilidade.
            </p>
            <div className="mt-8">
              <a
                href={whatsappWithText(
                  "Oi Leni! Vi no site e queria encomendar brownies 🍫",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-8 py-4 font-semibold text-white shadow-lg shadow-cocoa/25 transition-all hover:-translate-y-0.5 hover:bg-black"
              >
                <MessageCircle size={20} />
                Encomendar pelo WhatsApp
              </a>
            </div>
          </div>

          <div className="reveal relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2.5rem] border border-gold/50 rotate-3" />
            <img
              src={brownieSorvete}
              alt="Brownie caseiro com sorvete de creme"
              loading="lazy"
              className="relative aspect-square w-full rounded-[2rem] object-cover shadow-2xl shadow-cocoa/30"
            />
            <span className="absolute -bottom-5 left-6 rounded-full bg-white px-5 py-2 font-serif italic text-cocoa shadow-lg">
              Brownie com sorvete
            </span>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {brownies.map((brownie: Brownie, index: number) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={brownie.name}
                className="reveal flex flex-col rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-cocoa/5 transition-shadow hover:shadow-xl hover:shadow-cocoa/10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cocoa text-gold">
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-cocoa">
                  {brownie.name}
                </h3>
                <p className="mt-2 flex-grow text-sm leading-relaxed text-cocoa/65">
                  {brownie.desc}
                </p>
                <a
                  href={whatsappWithText(
                    `Oi Leni! Tenho interesse em: ${brownie.name} 🍫`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cocoa underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
                >
                  Quero esse
                  <MessageCircle size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Brownies;
