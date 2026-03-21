import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(t("contact.errFields"));
      return;
    }
    setSent(true);
  };

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));
  const inputClass = "w-full px-4 py-3 rounded-xl bg-card/50 dark:bg-background/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition text-sm";

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading title={t("contact.title")} subtitle={t("contact.subtitle")} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: Phone, label: t("contact.phone"), value: t("contact.phoneVal") },
              { icon: Mail, label: t("contact.email"), value: "info@alsafartravel.com" },
              { icon: MapPin, label: t("contact.office"), value: t("contact.address") },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-5 bg-card dark:bg-card/20 dark:backdrop-blur-sm border border-border rounded-2xl"
              >
                <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{item.label}</p>
                  <p className="text-muted-foreground text-sm" dir="auto">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <a
              href={`https://wa.me/${t("contact.phoneVal").replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> {t("contact.chatWhatsApp")}
            </a>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-card dark:bg-card/20 dark:backdrop-blur-sm border border-border rounded-2xl p-6 md:p-8 space-y-5"
          >
            {sent ? (
              <div className="text-center py-10">
                <Send className="h-12 w-12 text-gold mx-auto mb-3" />
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">{t("contact.successTitle")}</h3>
                <p className="text-muted-foreground text-sm">{t("contact.successDesc")}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">{t("contact.name")}</label>
                    <input className={inputClass} value={form.name} onChange={(e) => update("name", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">{t("contact.emailLabel")}</label>
                    <input type="email" className={inputClass} dir="ltr" value={form.email} onChange={(e) => update("email", e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{t("contact.subject")}</label>
                  <input className={inputClass} value={form.subject} onChange={(e) => update("subject", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{t("contact.message")}</label>
                  <textarea rows={5} className={inputClass} value={form.message} onChange={(e) => update("message", e.target.value)} />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl gradient-gold text-primary-foreground font-semibold text-sm shadow-gold hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4 rtl:-scale-x-100" /> {t("contact.btnSubmit")}
                </button>
              </>
            )}
          </motion.form>
        </div>

        <div className="mt-12 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-border">
          <iframe
            title="Al-Safar Travel Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102347.07090333207!2d3.04197!3d36.7538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fad679667fbab%3A0x6d9f8ecf4e6677fe!2sAlgiers%2C%20Algeria!5e0!3m2!1sen!2s!4v1689028888888!5m2!1sen!2s"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
