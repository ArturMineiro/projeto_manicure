import { Star } from "lucide-react";
import { testimonials, type Testimonial } from "../data/content";

const Testimonials = () => {
  return (
    <section className="py-20 bg-brand-dark text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-12">
          O que as clientes dizem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t: Testimonial, index: number) => (
            <div
              key={index}
              className="bg-white/10 p-6 rounded-xl backdrop-blur-sm"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="italic mb-4 text-gray-200">"{t.text}"</p>
              <p className="font-bold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
