import { Quote, Star } from "lucide-react";
import { testimonials, type Testimonial } from "../data/content";

const Testimonials = () => {
  return (
    <section className="relative py-24 bg-brand-dark text-white overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-primary/40 blur-3xl" />

      <div className="relative container mx-auto max-w-6xl px-4">
        <div className="reveal text-center">
          <span className="section-eyebrow">Depoimentos</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold">
            O que as clientes <span className="italic text-gold">dizem</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t: Testimonial) => (
            <figure
              key={t.name}
              className="reveal relative flex flex-col rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/10 backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <Quote
                size={40}
                className="absolute right-6 top-6 text-gold/30"
                fill="currentColor"
              />
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-5 flex-grow font-serif text-lg italic leading-relaxed text-white/90">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 font-serif font-bold text-gold">
                  {t.name.charAt(0)}
                </span>
                <span className="font-semibold">{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
