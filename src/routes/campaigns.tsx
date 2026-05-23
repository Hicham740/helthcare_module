import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Calendar, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle, Badge } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import { campaigns } from "@/lib/mock-data";

export const Route = createFileRoute("/campaigns")({
  component: CampaignsPage,
});

function CampaignsPage() {
  const { t, lang } = useI18n();
  const [registered, setRegistered] = useState<string[]>([]);

  const toggle = (id: string) =>
    setRegistered((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <AppShell>
      <SectionTitle title={t("campaigns_title")} subtitle={t("campaigns_sub")} />

      <div className="grid gap-5 md:grid-cols-2">
        {campaigns.map((c) => {
          const title = lang === "fr" ? c.titleFr : lang === "ar" ? c.titleAr : c.title;
          const desc = lang === "fr" ? c.descFr : lang === "ar" ? c.descAr : c.desc;
          const isReg = registered.includes(c.id);
          return (
            <Card key={c.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <Badge tone="gold">{c.category}</Badge>
                <Badge tone={c.eligible ? "success" : "neutral"}>
                  {c.eligible ? t("eligible") : t("not_eligible")}
                </Badge>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>

              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" /> {c.until}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" /> {c.spots} {t("spots_left")}
                </span>
              </div>

              <button
                onClick={() => toggle(c.id)}
                disabled={!c.eligible}
                className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all disabled:opacity-40 ${
                  isReg
                    ? "bg-success/15 text-success"
                    : "bg-gradient-emerald text-primary-foreground shadow-emerald hover:opacity-95"
                }`}
              >
                {isReg ? (
                  <>
                    <Check className="size-4" /> Registered
                  </>
                ) : (
                  t("register")
                )}
              </button>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
