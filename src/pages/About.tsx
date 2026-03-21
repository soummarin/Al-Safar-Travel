import { motion } from "framer-motion";
import { Target, Eye, HandHeart, Award } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import medinaImg from "@/assets/medina.jpg";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  const values = [
    { icon: HandHeart, title: t("about.v1Title"), desc: t("about.v1Desc") },
    { icon: Award, title: t("about.v2Title"), desc: t("about.v2Desc") },
    { icon: Target, title: t("about.v3Title"), desc: t("about.v3Desc") },
    { icon: Eye, title: t("about.v4Title"), desc: t("about.v4Desc") },
  ];

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading title={t("about.title")} subtitle={t("about.subtitle")} />

      {/* Story */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img src={medinaImg} alt="Medina" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
        </motion.div>
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">{t("about.storyTitle")}</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t("about.p1")}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t("about.p2")}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t("about.p3")}
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <SectionHeading title={t("about.valuesTitle")} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 bg-card border border-border rounded-2xl"
          >
            <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-4">
              <v.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h4 className="font-heading font-semibold text-foreground mb-2">{v.title}</h4>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </motion.div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default About;
