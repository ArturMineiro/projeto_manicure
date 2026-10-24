import { Hand, Feather, Scissors, MessageCircle } from "lucide-react";
import {
  contact,
  services,
  type Service,
  type ServiceCategory,
} from "../data/content";

const categories: {
  name: ServiceCategory;
  icon: typeof Hand;
  tagline: string;
}[] = [
  { name: "Unhas", icon: Hand, tagline: "Mãos e pés impecáveis" },
  { name: "Depilação", icon: Feather, tagline: "Pele lisinha e macia" },
  { name: "Cabelos", icon: Scissors, tagline: "Cor, brilho e alinhamento" },
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-blush overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-brand-light blur-3xl opacity-60" />

      <div className="relative container mx-auto max-w-6xl px-4">
        <div className="reveal text-center max-w-2xl mx-auto">
          <span className="section-eyebrow">Tabela de preços</span>
          <h2 className="section-title mt-4">Meus Serviços</h2>
          <p className="mt-4 text-ink/60">
            Escolha o seu momento de cuidado. Todos os atendimentos são feitos
            com hora marcada.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {categories.map(({ name, icon: Icon, tagline }) => (
            <div
              key={name}
              className="reveal flex flex-col rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-brand-dark/5 transition-shadow hover:shadow-xl hover:shadow-brand-dark/5"
            >
              <div className="flex items-center gap-4 border-b border-dashed border-gold/40 pb-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-primary">
                  <Icon size={26} />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-ink">
                    {name}
                  </h3>
                  <p className="text-sm text-ink/50">{tagline}</p>
                </div>
              </div>

              <ul className="mt-6 flex-grow space-y-6">
                {services
                  .filter((service: Service) => service.category === name)
                  .map((service: Service) => (
                    <li key={service.name}>
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-ink">
                          {service.name}
                        </span>
                        <span className="flex-grow border-b border-dotted border-ink/20 translate-y-[-4px]" />
                        <span className="whitespace-nowrap font-serif text-lg font-bold text-brand-primary">
                          {service.price}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink/55">{service.desc}</p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={20} />
            Quero agendar
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
