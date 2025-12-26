import { Star } from "lucide-react";
import { services, type Service } from "../data/content";

const Services = () => {
  return (
    <section id="services" className="py-20 bg-brand-light/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-serif font-bold text-center mb-12 text-brand-dark">
          Meus Serviços
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service: Service, index: number) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center mb-4 text-brand-primary">
                <Star size={20} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {service.name}
              </h3>
              <p className="text-gray-500 mb-6 text-sm flex-grow">
                {service.desc}
              </p>
              <span className="text-2xl font-serif font-bold text-brand-primary">
                {service.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
