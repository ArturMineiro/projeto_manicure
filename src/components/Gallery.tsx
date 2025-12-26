import { Instagram } from "lucide-react";
import cabeloservico from "../assets/images/maosservicessites3.jpeg";
import pessservice1 from "../assets/images/pemanicure.jpeg";
import unhasservice2 from "../assets/images/masservicesite2.jpeg";
import unhaservice3 from "../assets/images/unhaaservice3.jpeg";

const Gallery = () => {
  const images: string[] = [
    cabeloservico,
    pessservice1,
    unhasservice2,
    unhaservice3,
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-12 text-brand-dark">
          Trabalhos Recentes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Unha ${index + 1}`}
              className="rounded-lg shadow-md hover:opacity-90 transition-opacity w-full h-64 object-cover"
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/leni_manicure/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-brand-primary font-bold hover:underline"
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
