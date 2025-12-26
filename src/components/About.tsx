import { CheckCircle, Star, Clock } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold mb-6 text-brand-dark">
            Sobre a Leni
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Com mais de 10 anos de experiência, sou apaixonada por elevar a
            autoestima das minhas clientes. Utilizo materiais esterilizados e as
            melhores marcas de esmaltes do mercado para garantir segurança e um
            acabamento impecável.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-brand-light/20 rounded-lg">
              <CheckCircle
                className="mx-auto text-brand-primary mb-2"
                size={32}
              />
              <h3 className="font-bold">100% Esterilizados</h3>
            </div>
            <div className="p-4 bg-brand-light/20 rounded-lg">
              <Star className="mx-auto text-brand-primary mb-2" size={32} />
              <h3 className="font-bold">Produtos de qualidade</h3>
            </div>
            <div className="p-4 bg-brand-light/20 rounded-lg">
              <Clock className="mx-auto text-brand-primary mb-2" size={32} />
              <h3 className="font-bold">Pontualidade</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
