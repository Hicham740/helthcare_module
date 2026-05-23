import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Syringe, Pill, FileText } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle, Badge } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import { allergies, vaccines, consultations, prescriptions, student } from "@/lib/mock-data";

export const Route = createFileRoute("/record")({
  component: RecordPage,
});

function RecordPage() {
  const { t } = useI18n();
  return (
    <AppShell>
      <SectionTitle title={t("record_title")} subtitle={t("record_sub")} />

      {/* Patient banner */}
      <Card className="bg-gradient-emerald text-primary-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs opacity-80">Patient</div>
            <div className="mt-1 font-display text-2xl">{student.name}</div>
            <div className="text-sm opacity-80">{student.matricule} · {student.faculty}</div>
          </div>
          <div className="flex gap-2">
            <span className="rounded-lg bg-gold px-3 py-1.5 text-sm font-semibold text-gold-foreground">
              {student.bloodType}
            </span>
            <span className="rounded-lg bg-primary-foreground/15 px-3 py-1.5 text-xs">
              {student.year}
            </span>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Allergies */}
        <Card>
          <SubHeader icon={AlertTriangle} title={t("allergies")} accent="danger" />
          <ul className="mt-3 space-y-2">
            {allergies.map((a) => (
              <li key={a.name} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                <span className="text-sm font-medium text-foreground">{a.name}</span>
                <Badge tone={a.severity === "high" ? "danger" : "warning"}>{a.severity}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* Vaccines */}
        <Card>
          <SubHeader icon={Syringe} title={t("vaccines")} />
          <ul className="mt-3 space-y-2">
            {vaccines.map((v) => (
              <li key={v.name} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                <div>
                  <div className="text-sm font-medium text-foreground">{v.name}</div>
                  <div className="text-xs text-muted-foreground">{v.date}</div>
                </div>
                <Badge
                  tone={
                    v.status === "up_to_date" ? "success" : v.status === "due" ? "warning" : "danger"
                  }
                >
                  {t(v.status)}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* Consultations */}
        <Card className="lg:col-span-2">
          <SubHeader icon={FileText} title={t("consultations")} />
          <div className="mt-3 divide-y divide-border">
            {consultations.map((c, i) => (
              <div key={i} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{c.type}</span>
                    <Badge>{c.date}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{c.doctor}</div>
                </div>
                <p className="max-w-xl text-sm text-foreground/80">{c.summary}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Prescriptions */}
        <Card className="lg:col-span-2">
          <SubHeader icon={Pill} title={t("prescriptions")} />
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {prescriptions.map((p, i) => (
              <div
                key={i}
                className={`rounded-xl border p-4 ${
                  p.active ? "border-primary/40 bg-primary/5" : "border-border bg-muted/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{p.drug}</span>
                  <Badge tone={p.active ? "success" : "neutral"}>{p.active ? "Active" : "Ended"}</Badge>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{p.posology}</div>
                <div className="mt-2 text-xs text-muted-foreground">{p.date}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function SubHeader({
  icon: Icon,
  title,
  accent,
}: {
  icon: typeof FileText;
  title: string;
  accent?: "danger";
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`grid size-8 place-items-center rounded-lg ${
          accent === "danger" ? "bg-destructive/15 text-destructive" : "bg-primary/10 text-primary"
        }`}
      >
        <Icon className="size-4" />
      </div>
      <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
    </div>
  );
}
