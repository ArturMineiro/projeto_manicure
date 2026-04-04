import { useState, useEffect } from "react";
import { X } from "lucide-react";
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

  const isOpen = externalOpen ?? internalOpen;

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
  };

  useEffect(() => {
    setInternalOpen(true); // abre automaticamente
  }, []);

  if (!isOpen) return null;
  const pixCode = "17.131.175/0001-30";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      alert("Código Pix copiado!");
    } catch (err) {
      console.error("Erro ao copiar", err);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative z-50 w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-green-600 px-6 py-4 relative">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-white/80 hover:text-white"
          >
            <X size={24} />
          </button>

          <h2 className="text-xl font-bold text-white text-center">
            Pagar com Pix
          </h2>
        </div>

        {/* Body */}
        <div className="p-6 text-center">
          {descricao && <p className="text-gray-600 mb-2">{descricao}</p>}
          {valor && (
            <p className="text-green-600 font-bold text-lg mb-4">{valor}</p>
          )}
          <div className="flex justify-center mb-4">
            <img
              src={qrCodePix}
              alt="QR Code Pix"
              className="w-56 h-56 object-contain border rounded-lg"
            />
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Escaneie o QR Code com o app do seu banco
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Copiar o código Pix abaixo:
          </p>

          <div
            onClick={handleCopy}
            className="bg-gray-100 p-3 rounded-lg mt-2 cursor-pointer hover:bg-gray-200 transition-all border border-gray-300 mb-3"
          >
            <code className="text-sm text-gray-700 break-all ">{pixCode}</code>
          </div>
          <button
            onClick={handleClose}
            className="w-full bg-green-600 text-white py-2 rounded-full font-semibold hover:bg-green-700"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PixQrCodeModal;
