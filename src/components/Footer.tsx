import { Link } from "react-router-dom";
import { Moon, Phone, Mail, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="gradient-green text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Moon className="h-6 w-6 text-gold" />
            <span className="font-heading text-xl font-bold">Al-Safar Travel</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            {t("footer.desc")}
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4 text-gold">{t("footer.quickLinks")}</h4>
          <div className="flex flex-col gap-2">
            {[
              { to: "/packages", label: t("nav.packages") },
              { to: "/booking", label: t("nav.bookNow") },
              { to: "/guide", label: t("nav.guide") },
              { to: "/about", label: t("nav.about") },
              { to: "/contact", label: t("nav.contact") },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-primary-foreground/70 hover:text-gold text-sm transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4 text-gold">{t("footer.contactInfo")}</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" />
              <span dir="ltr">{t("contact.phoneVal")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" />
              <span>info@alsafartravel.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              <span>{t("contact.address")}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4 text-gold">{t("footer.officeHours")}</h4>
          <div className="text-sm text-primary-foreground/70 space-y-1">
            <p>{t("footer.hours1")}</p>
            <p>{t("footer.hours2")}</p>
            <p>{t("footer.hours3")}</p>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} {t("footer.rights")}
      </div>
    </div>
  </footer>
  );
};

export default Footer;
