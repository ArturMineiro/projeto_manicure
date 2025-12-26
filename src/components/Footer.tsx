import { MessageCircle, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Coluna 1: A Marca Pessoal */}
        <div>
          <span className="font-serif text-2xl font-bold text-white block mb-4">
            Leni Manicure
          </span>
          <p className="text-sm leading-relaxed mb-4">
            Dedicação exclusiva e atendimento personalizado para realçar sua
            beleza. Qualidade e segurança em cada detalhe.
          </p>
        </div>

        {/* Coluna 2: Contatos Diretos (Com Links) */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">
            Fale Comigo
          </h3>
          <ul className="space-y-4">
            <li>
              <a
                href="https://wa.me/5521974081023"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors group"
              >
                <MessageCircle
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>(21) 98187-2757</span>
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/leni_manicure"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-pink-400 transition-colors group"
              >
                <Instagram
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>@leni_manicure</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Disponibilidade */}
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">
            Atendimento
          </h3>
          <p className="text-sm mb-2 text-gray-400">
            Trabalho exclusivamente com hora marcada para melhor te atender.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} Leni Manicure. Desenvolvido com carinho.
      </div>
    </footer>
  );
};

export default Footer;
