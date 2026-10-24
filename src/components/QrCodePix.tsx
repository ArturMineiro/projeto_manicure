import { useState } from "react";
import { X, Copy, Check } from "lucide-react";
import qrCodePix from "../assets/images/qrcodecaixa.jpeg";

interface PixQrCodeModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  valor?: string;
  descricao?: string;
}

const PixQrCodeModal = ({
  isOpen: externalOpen,
  onClose,
  valor,
  descricao,
}: PixQrCodeModalProps) => {
  const [internalOpen, setInternalOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const isOpen = externalOpen ?? internalOpen;

  const handleClose = () => {
    setCopied(false);
    if (onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
  };

  if (!isOpen) return null;
  const pixCode = "17.131.175/0001-30";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Erro ao copiar", err);
    }
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pix-title"
        className="relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-white shadow-2xl animate-fade-up"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-brand-primary to-brand-dark px-6 py-6 text-center">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Fechar"
          >
            <X size={22} />
          </button>
          <h2 id="pix-title" className="font-serif text-2xl font-bold text-white">
            Pagar com Pix
          </h2>
          <p className="mt-1 text-sm text-white/75">Rápido, seguro e sem taxas</p>
        </div>

        {/* Body */}
        <div className="p-6 text-center">
          {descricao && <p className="text-ink/60 mb-2">{descricao}</p>}
          {valor && (
            <p className="font-serif text-2xl font-bold text-brand-primary mb-4">
              {valor}
            </p>
          )}
          <div className="mx-auto mb-4 w-fit rounded-2xl border border-gold/40 p-3">
            <img
              src={qrCodePix}
              alt="QR Code Pix"
              className="h-52 w-52 object-contain"
            />
          </div>
          <p className="text-sm text-ink/60 mb-4">
            Escaneie o QR Code com o app do seu banco ou copie a chave abaixo:
          </p>

          <button
            onClick={handleCopy}
            className="mb-4 flex w-full items-center justify-between gap-3 rounded-xl border border-brand-dark/10 bg-blush px-4 py-3 transition-colors hover:border-brand-primary"
          >
            <code className="text-sm text-ink break-all">{pixCode}</code>
            <span
              className={`flex shrink-0 items-center gap-1 text-xs font-semibold ${
                copied ? "text-green-600" : "text-brand-primary"
              }`}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copiado!" : "Copiar"}
            </span>
          </button>
          <button
            onClick={handleClose}
            className="w-full rounded-full bg-brand-dark py-3 font-semibold text-white transition-colors hover:bg-brand-primary"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PixQrCodeModal;
