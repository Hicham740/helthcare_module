import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Stethoscope, Smile, Brain, HeartPulse, Check, Clock, MapPin } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle, Badge } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import { slots, upcomingAppointment } from "@/lib/mock-data";

export const Route = createFileRoute("/appointments")({
  component: AppointmentsPage,
});

type ConsultType = keyof typeof slots;

const consultIcons: Record<ConsultType, typeof Stethoscope> = {
  general: Stethoscope,
  dental: Smile,
  psych: Brain,
  nurse: HeartPulse,
};

function AppointmentsPage() {
  const { t } = useI18n();
  const [type, setType] = useState<ConsultType>("general");
  const [slot, setSlot] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const types: ConsultType[] = ["general", "dental", "psych", "nurse"];

  if (confirmed) {
    return (
      <AppShell>
        <div className="mx-auto max-w-xl">
          <Card className="text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-success/15 text-success">
              <Check className="size-7" />
            </div>
            <h2 className="mt-4 font-display text-2xl text-foreground">{t("booked")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t("booked_desc")}</p>
            <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4 text-start">
              <div className="text-sm font-medium text-foreground">{t(type)}</div>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4" /> {upcomingAppointment.date} · {slot}
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" /> {upcomingAppointment.location}
              </div>
            </div>
            <button
              onClick={() => { setConfirmed(false); setSlot(null); setSymptoms(""); }}
              className="mt-6 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
            >
              OK
            </button>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <SectionTitle title={t("quick_book")} subtitle={t("quick_book_desc")} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("consult_type")}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {types.map((c) => {
                const Icon = consultIcons[c];
                const active = type === c;
                return (
                  <button
                    key={c}
                    onClick={() => { setType(c); setSlot(null); }}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-sm transition-all ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-emerald"
                        : "border-border bg-card text-foreground hover:border-primary/40"
                    }`}
                  >
                    <Icon className="size-5" />
                    <span className="text-xs font-medium">{t(c)}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("pick_slot")}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">{upcomingAppointment.date}</div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {slots[type].map((s) => {
                const active = slot === s;
                return (
                  <button
                    key={s}
                    onClick={() => setSlot(s)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/40"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("pre_visit")}
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={4}
              className="mt-3 w-full resize-none rounded-lg border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              placeholder="..."
            />
          </Card>
        </div>

        <div>
          <Card className="sticky top-20">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Summary
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <Row label={t("consult_type")} value={t(type)} />
              <Row label={t("pick_slot")} value={slot ?? "—"} />
              <Row label="Date" value={upcomingAppointment.date} />
              <Row label="Centre" value={upcomingAppointment.location} />
            </div>
            <button
              disabled={!slot}
              onClick={() => setConfirmed(true)}
              className="mt-6 w-full rounded-full bg-gradient-emerald py-3 text-sm font-semibold text-primary-foreground shadow-emerald transition-opacity disabled:opacity-40"
            >
              {t("confirm")}
            </button>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <Badge tone="success">FHIR R4</Badge>
              <Badge>AES-256</Badge>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border pb-2 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-end font-medium text-foreground">{value}</span>
    </div>
  );
}
