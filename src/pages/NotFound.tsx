import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Compass, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const { t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    console.warn("404 route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-background px-4 py-24">
      <div className="text-center max-w-md mx-auto p-8 rounded-3xl bg-card border border-border shadow-xl">
        <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-6 shadow-gold">
          <Compass className="h-8 w-8 text-primary-foreground animate-pulse" />
        </div>
        <h1 className="font-heading text-6xl font-bold text-gold mb-2">
          {t("notFound.title")}
        </h1>
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-3">
          {t("notFound.subtitle")}
        </h2>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          {t("notFound.desc")}
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-gold text-primary-foreground font-semibold text-sm shadow-gold hover:scale-105 transition-transform"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t("notFound.btnHome")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
