import { ShieldCheck, Gem, Clock, Heart } from "lucide-react";
import maos from "../assets/images/maosservicessites3.jpeg";
import unhas from "../assets/images/masservicesite2.jpeg";

const highlights = [
  {
    icon: ShieldCheck,
    title: "100% Esterilizados",
    text: "Materiais higienizados e esterilizados a cada atendimento.",
  },
  {
    icon: Gem,
    title: "Produtos de qualidade",
    text: "As melhores marcas de esmaltes e cosméticos do mercado.",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    text: "Hora marcada e respeito ao seu tempo.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 grid gap-16 md:grid-cols-2 items-center">
        {/* Colagem de fotos */}
        <div className="reveal relative mx-auto w-full max-w-md">
          <img
            src={maos}
            alt="Unhas feitas pela Leni"
            className="w-4/5 aspect-[4/5] rounded-[2rem] object-cover shadow-xl"
          />
          <img
            src={unhas}
            alt="Esmaltação delicada"
            className="absolute -bottom-10 right-0 w-1/2 aspect-square rounded-[1.5rem] object-cover border-8 border-white shadow-xl"
          />
          <div className="absolute -top-5 -left-5 -z-0 h-24 w-24 rounded-full border border-gold/50" />
        </div>

        <div className="reveal text-center md:text-left">
          <span className="section-eyebrow">Sobre a Leni</span>
          <h2 className="section-title mt-4">
            Mais de 10 anos cuidando de{" "}
            <span className="italic text-brand-primary">você</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            Sou apaixonada por elevar a autoestima das minhas clientes. Cada
            atendimento é um momento só seu: com calma, carinho e atenção aos
            detalhes, utilizando materiais esterilizados e as melhores marcas
            para garantir segurança e um acabamento impecável.
          </p>
          <p className="mt-4 flex items-center justify-center md:justify-start gap-2 font-serif italic text-brand-dark">
            <Heart size={16} className="text-brand-primary" fill="currentColor" />
            Feito com amor, do primeiro ao último detalhe.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-brand-dark/5 bg-blush p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-primary shadow-sm">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-ink/60 leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
