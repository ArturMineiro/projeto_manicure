import { MessageCircle } from "lucide-react";
import { contact } from "../data/content";

const WhatsAppBtn = () => {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-900/30 transition-all hover:scale-110 hover:bg-green-600"
      aria-label="Agendar no WhatsApp"
    >
      {/* Anel pulsante discreto */}
      <span className="absolute inset-0 rounded-full bg-green-500 opacity-60 animate-ping [animation-duration:2.5s]" />
      <MessageCircle size={30} className="relative" />
    </a>
  );
};

export default WhatsAppBtn;
