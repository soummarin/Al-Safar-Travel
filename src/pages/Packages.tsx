import SectionHeading from "@/components/SectionHeading";
import PackageCard from "@/components/PackageCard";
import { packages } from "@/data/packages";
import { useTranslation } from "react-i18next";

const Packages = () => {
  const { t } = useTranslation();

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading
          title={t("packagesSection.title")}
          subtitle={t("packagesSection.subtitle")}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
