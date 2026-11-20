import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const WhatsAppButton = () => {
  const { t } = useTranslation();
  const phone = t("contact.phoneVal") || "+213 550 12 34 56";
  const cleanPhone = phone.replace(/[^0-9]/g, "");

  return (
    <a
      href={`https://wa.me/${cleanPhone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform hover:shadow-xl"
    >
      <MessageCircle className="h-6 w-6" fill="white" stroke="white" />
    </a>
  );
};

export default WhatsAppButton;
