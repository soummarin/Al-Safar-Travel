import { Link } from "react-router-dom";
import { Check, Clock, Building, Bus } from "lucide-react";
import type { UmrahPackage } from "@/data/packages";
import { useTranslation } from "react-i18next";

const PackageCard = ({ pkg }: { pkg: UmrahPackage; index?: number }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`relative rounded-2xl bg-card dark:bg-card/20 dark:backdrop-blur-sm border overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 ${
        pkg.featured ? "border-gold shadow-gold ring-2 ring-gold/20" : "border-border"
      }`}
    >
      {pkg.tag && (
        <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto px-3 py-1 rounded-full text-xs font-bold gradient-gold text-primary-foreground shadow-sm">
          {t(`packageDetails.tags.${pkg.tag.replace(/\s+/g, "")}`)}
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-heading text-xl font-bold text-foreground mb-1">
          {t(`packages.${pkg.id}.name`)}
        </h3>

        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-3xl font-bold text-gold">
            {pkg.price.toLocaleString()} {t("common.currency")}
          </span>
          <span className="text-muted-foreground text-sm">
            {t("packageDetails.person")}
          </span>
        </div>

        <div className="space-y-3 mb-6 text-sm">
          <div className="flex items-center gap-2 text-foreground">
            <Clock className="h-4 w-4 text-gold flex-shrink-0" />
            {t(`packages.${pkg.id}.duration`)}
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Building className="h-4 w-4 text-gold flex-shrink-0" />
            {t(`packages.${pkg.id}.hotel`)}
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Bus className="h-4 w-4 text-gold flex-shrink-0" />
            {t(`packages.${pkg.id}.transport`)}
          </div>
        </div>

        <div className="border-t border-border pt-4 mb-6 flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {t("packageDetails.servicesIncluded")}
          </p>
          <ul className="space-y-2">
            {pkg.services.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="h-3.5 w-3.5 text-gold flex-shrink-0" />
                {t(`services.${s}`)}
              </li>
            ))}
          </ul>
        </div>

        <Link
          to={`/booking?package=${pkg.id}`}
          className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] ${
            pkg.featured
              ? "gradient-gold text-primary-foreground shadow-gold"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {t("packageDetails.bookThis")}
        </Link>
      </div>
    </div>
  );
};

export default PackageCard;
