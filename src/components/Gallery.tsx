import { Instagram } from "lucide-react";
import maosservico from "../assets/images/maosservicessites3.jpeg";
import pessservice1 from "../assets/images/pemanicure.jpeg";
import unhaservice3 from "../assets/images/unhaaservice3.jpeg";
import cabeloservico from "../assets/images/cabeloservico1.jpeg";
import unhasservice4 from "../assets/images/unhasservice2.jpeg";
import { contact } from "../data/content";

const Gallery = () => {
  // "span" define o tamanho de cada foto no mosaico
  const images: { src: string; alt: string; span: string }[] = [
    { src: maosservico, alt: "Unhas decoradas", span: "row-span-2" },
    { src: pessservice1, alt: "Pedicure", span: "md:col-span-2" },
    { src: unhasservice4, alt: "Manicure", span: "" },
    { src: cabeloservico, alt: "Cabelo alinhado com botox capilar", span: "" },
    { src: unhaservice3, alt: "Unhas feitas", span: "md:col-span-2" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="reveal text-center max-w-2xl mx-auto">
          <span className="section-eyebrow">Portfólio</span>
          <h2 className="section-title mt-4">Trabalhos Recentes</h2>
          <p className="mt-4 text-ink/60">
            Um pouquinho do carinho que coloco em cada atendimento.
          </p>
        </div>

        <div className="reveal mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[11rem] md:auto-rows-[13rem] gap-4">
          {images.map((img) => (
            <figure
              key={img.src}
              className={`group relative overflow-hidden rounded-2xl ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="font-serif italic text-white">{img.alt}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <Instagram size={20} />
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
