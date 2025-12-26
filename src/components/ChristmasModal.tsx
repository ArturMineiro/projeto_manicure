import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { X } from "lucide-react";

const ChristmasModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // 1. Configura o tamanho da janela para o confete
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // 2. ABERTURA SEMPRE (Removemos o localStorage)
    setIsOpen(true);

    // Limpeza do evento de resize
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // O "return null" deve ficar APÓS todos os hooks
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fundo Escuro com Blur */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Efeito de Confete (Chuva de Natal) */}
      <div className="absolute inset-0 pointer-events-none z-60">
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={200}
          colors={["#EF4444", "#10B981", "#FCD34D", "#FFFFFF"]}
        />
      </div>

      {/* O Modal */}
      <div className="relative z-70 w-full max-w-md transform overflow-hidden rounded-2xl bg-white text-center shadow-2xl transition-all border-4 border-red-600 animate-in fade-in zoom-in duration-300">
        {/* Cabeçalho Decorativo */}
        <div className="bg-red-600 px-6 py-4 relative overflow-hidden">
          {/* Botão Fechar (Com z-20 corrigido) */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 z-20 text-white/80 hover:text-white hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-3xl font-serif font-bold text-white mt-2 drop-shadow-md relative z-10">
            🎄 Feliz Natal!
          </h2>

          {/* Fundo Stardust (Com pointer-events-none corrigido) */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
        </div>

        {/* Corpo da Mensagem */}
        <div className="px-6 py-8 bg-gradient-to-b from-white to-red-50">
          <p className="text-gray-700 text-lg leading-relaxed mb-6 font-medium">
            Olá! ✨
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Neste Natal, desejamos que seu lar seja iluminado por muito amor,
            paz e alegria. Obrigado por confiar em nosso trabalho e fazer parte
            da nossa história este ano!
          </p>

          <p className="text-brand-primary font-serif italic text-xl text-red-600 mb-8">
            "Que a beleza do Natal renove suas esperanças!"
          </p>

          {/* Botão de Ação (CTA) */}
          <button
            onClick={() => setIsOpen(false)}
            className="w-full rounded-full bg-red-600 px-6 py-3 text-white font-bold shadow-lg hover:bg-red-700 transition-all"
          >
            Amém! Feliz Natal ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChristmasModal;
