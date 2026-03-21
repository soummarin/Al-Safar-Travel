import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Shield, Users, Headphones, ArrowRight, Quote } from "lucide-react";
import heroImg from "@/assets/hero-mecca.jpg";
import medinaImg from "@/assets/medina.jpg";
import SectionHeading from "@/components/SectionHeading";
import PackageCard from "@/components/PackageCard";
import { packages } from "@/data/packages";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t } = useTranslation();

  const features = [
    { icon: Shield, title: t("features.f1Title"), desc: t("features.f1Desc") },
    { icon: Users, title: t("features.f2Title"), desc: t("features.f2Desc") },
    { icon: Star, title: t("features.f3Title"), desc: t("features.f3Desc") },
    { icon: Headphones, title: t("features.f4Title"), desc: t("features.f4Desc") },
  ];

  const testimonials = [
    { name: t("testimonials.t1Name"), text: t("testimonials.t1Text"), rating: 5 },
    { name: t("testimonials.t2Name"), text: t("testimonials.t2Text"), rating: 5 },
    { name: t("testimonials.t3Name"), text: t("testimonials.t3Text"), rating: 5 },
  ];
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Masjid al-Haram, Mecca" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold font-heading text-lg md:text-xl mb-4 tracking-wide"
          >
            {t("hero.bismillah")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
          >
            {t("hero.title1")} <br />
            <span className="text-gold">{t("hero.title2")}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/booking"
              className="px-8 py-4 rounded-xl gradient-gold text-primary-foreground font-semibold text-lg shadow-gold hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
            >
              {t("hero.btnBook")} <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
            </Link>
            <Link
              to="/packages"
              className="px-8 py-4 rounded-xl border-2 border-gold/50 text-primary-foreground font-semibold text-lg hover:bg-gold/10 transition-colors inline-flex items-center justify-center"
            >
              {t("hero.btnPackages")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title={t("features.title")} subtitle={t("features.subtitle")} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center p-6 rounded-2xl bg-card dark:backdrop-blur-sm border border-border hover:shadow-gold/10 hover:-translate-y-1 hover:shadow-lg transition-all dark:bg-card/20"
              >
                <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-4">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <SectionHeading title={t("packagesSection.title")} subtitle={t("packagesSection.subtitle")} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.slice(0, 3).map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/packages" className="inline-flex items-center gap-2 text-gold font-semibold hover:underline">
              {t("packagesSection.viewAll")} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </section>

      {/* Medina Banner */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img src={medinaImg} alt="Al-Masjid an-Nabawi, Medina" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center px-4"
          >
            <p className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
              {t("banner.title")}
            </p>
            <p className="text-primary-foreground/80 text-lg">
              {t("banner.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title={t("testimonials.title")} subtitle={t("testimonials.subtitle")} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card dark:backdrop-blur-sm border border-border rounded-2xl p-6 dark:bg-card/20 hover:-translate-y-1 transition-transform"
              >
                <Quote className="h-8 w-8 text-gold/30 mb-3" />
                <p className="text-foreground text-sm leading-relaxed mb-4">{t.text}</p>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-heading font-semibold text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-green">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {t("cta.title")}
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              {t("cta.subtitle")}
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-gold text-primary-foreground font-semibold text-lg shadow-gold hover:scale-105 transition-transform"
            >
              {t("cta.btn")} <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
