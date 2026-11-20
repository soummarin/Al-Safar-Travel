import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { packages } from "@/data/packages";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

const Booking = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("package") || "";
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    packageId: preselected,
    travelers: "1",
    date: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.packageId || !form.date) {
      toast.error(t("booking.errFields"));
      return;
    }

    setLoading(true);

    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase.from("bookings").insert({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          package_id: form.packageId,
          travel_date: form.date,
          travelers: parseInt(form.travelers, 10) || 1,
          notes: form.notes ? form.notes.trim() : null,
        });

        if (error) {
          console.error("Booking error from Supabase:", error);
          toast.error(error.message || t("booking.errFields"));
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error("Supabase request failed:", err);
      }
    }

    setLoading(false);
    setSubmitted(true);
  };

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  if (submitted) {
    return (
      <div className="pt-24 pb-20 min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8 rounded-2xl bg-card border border-border shadow-lg">
          <CheckCircle className="h-16 w-16 text-gold mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
            {t("booking.successTitle")}
          </h2>
          <p className="text-muted-foreground">{t("booking.successDesc")}</p>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-card/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition text-sm dark:bg-background/50";
  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <SectionHeading title={t("booking.title")} subtitle={t("booking.subtitle")} />

        <form
          onSubmit={handleSubmit}
          className="bg-card dark:bg-card/20 dark:backdrop-blur-sm border border-border rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div>
            <label className={labelClass}>{t("booking.fullName")}</label>
            <input
              required
              className={inputClass}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{t("booking.email")}</label>
              <input
                required
                type="email"
                className={inputClass}
                dir="ltr"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{t("booking.phone")}</label>
              <input
                required
                type="tel"
                className={inputClass}
                dir="ltr"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>{t("booking.selectPackage")}</label>
            <select
              required
              className={inputClass}
              value={form.packageId}
              onChange={(e) => update("packageId", e.target.value)}
            >
              <option value="">{t("booking.choosePackage")}</option>
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {t(`packages.${p.id}.name`)} – {p.price.toLocaleString()} {t("common.currency")}
                  {t("packageDetails.person")}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{t("booking.travelDate")}</label>
              <input
                required
                type="date"
                className={inputClass}
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{t("booking.travelers")}</label>
              <input
                type="number"
                min="1"
                max="50"
                className={inputClass}
                value={form.travelers}
                onChange={(e) => update("travelers", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>{t("booking.notes")}</label>
            <textarea
              rows={3}
              className={inputClass}
              placeholder={t("booking.notesPlaceholder")}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl gradient-gold text-primary-foreground font-semibold text-sm shadow-gold hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4 rtl:-scale-x-100" />
            )}
            {t("booking.btnSubmit")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
