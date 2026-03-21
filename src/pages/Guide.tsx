import { motion } from "framer-motion";
import { BookOpen, Footprints, Scissors, CircleDot, MapPin, Luggage, User, AlertTriangle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useTranslation } from "react-i18next";

const Guide = () => {
  const { t } = useTranslation();

  const steps = [
    { icon: User, title: t("guide.s1Title"), desc: t("guide.s1Desc") },
    { icon: CircleDot, title: t("guide.s2Title"), desc: t("guide.s2Desc") },
    { icon: BookOpen, title: t("guide.s3Title"), desc: t("guide.s3Desc") },
    { icon: Scissors, title: t("guide.s4Title"), desc: t("guide.s4Desc") },
  ];

  const tips = [
    { icon: Luggage, title: t("guide.t1Title"), desc: t("guide.t1Desc") },
    { icon: MapPin, title: t("guide.t2Title"), desc: t("guide.t2Desc") },
    { icon: Footprints, title: t("guide.t3Title"), desc: t("guide.t3Desc") },
    { icon: AlertTriangle, title: t("guide.t4Title"), desc: t("guide.t4Desc") },
  ];

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading title={t("guide.title")} subtitle={t("guide.subtitle")} />

        {/* Steps */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl font-bold text-foreground mb-6">{t("guide.stepsTitle")}</h3>
        <div className="space-y-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 bg-card border border-border rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">{s.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        </div>

        {/* Tips */}
        <div>
          <h3 className="font-heading text-2xl font-bold text-foreground mb-6">{t("guide.tipsTitle")}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tips.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 bg-card border border-border rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-2">
                <t.icon className="h-5 w-5 text-gold" />
                <h4 className="font-heading font-semibold text-foreground">{t.title}</h4>
              </div>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </motion.div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};

export default Guide;
