import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon as MoonIcon, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/packages", label: t("nav.packages") },
    { to: "/booking", label: t("nav.booking") },
    { to: "/guide", label: t("nav.guide") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <MoonIcon className="h-6 w-6 text-gold" />
          <span className="font-heading text-xl font-bold text-foreground">
            Al-Safar <span className="text-gold">Travel</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === l.to
                  ? "text-gold bg-secondary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex items-center ml-2 border border-border rounded-md px-2 py-1 bg-secondary/30">
            <Globe className="h-4 w-4 text-muted-foreground me-2" />
            <select
              value={i18n.language.substring(0,2)}
              onChange={changeLanguage}
              className="bg-transparent text-sm text-foreground focus:outline-none cursor-pointer"
              dir="ltr"
            >
              <option value="fr">FR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
            </select>
          </div>
          <div className="ml-2 rtl:ml-0 rtl:mr-2">
            <ThemeToggle />
          </div>
          <Link
            to="/booking"
            className="ms-3 px-5 py-2 rounded-lg gradient-gold text-primary-foreground font-semibold text-sm shadow-gold transition-transform hover:scale-105"
          >
            {t("nav.bookNow")}
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <div className="flex items-center border border-border rounded-md px-1.5 py-1 bg-secondary/30">
            <Globe className="h-4 w-4 text-muted-foreground me-1" />
            <select
              value={i18n.language.substring(0,2)}
              onChange={changeLanguage}
              className="bg-transparent text-xs text-foreground focus:outline-none cursor-pointer"
              dir="ltr"
            >
              <option value="fr">FR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
            </select>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="p-1 text-foreground"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === l.to
                      ? "text-gold bg-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setOpen(false)}
                className="mt-2 px-5 py-2.5 rounded-lg gradient-gold text-primary-foreground font-semibold text-sm text-center shadow-gold"
              >
                {t("nav.bookNow")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
