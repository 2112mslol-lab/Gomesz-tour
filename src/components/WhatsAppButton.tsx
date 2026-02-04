import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const whatsappLink =
    "https://wa.me/5598988973126?text=Olá! Gostaria de saber mais sobre os passeios.";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white px-6 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
      <span className="font-medium hidden sm:inline">Fale Conosco</span>
    </a>
  );
};

export default WhatsAppButton;
