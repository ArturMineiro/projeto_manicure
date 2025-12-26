import { MessageCircle } from "lucide-react";

const WhatsAppBtn = () => {
  return (
    <a
      href="https://wa.me/5521981872757"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50 animate-bounce"
      aria-label="Agendar no WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
};

export default WhatsAppBtn;
