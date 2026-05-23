import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, FileText, Activity, ChevronRight, MapPin, Clock, Syringe, AlertTriangle, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, Badge } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import { student, upcomingAppointment, vaccines, campaigns, consultations } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  const { t, lang } = useI18n();
  const upToDate = vaccines.filter((v) => v.status === "up_to_date").length;
  const overdue = vaccines.filter((v) => v.status === "overdue").length;

  return (
    <AppShell>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero p-6 text-primary-foreground sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <div className="text-sm opacity-80">{t("greeting")}</div>
          <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
            {student.name.split(" ")[0]} 👋
          </h1>
          <p className="mt-3 max-w-md text-sm opacity-90 sm:text-base">
            {student.faculty} · {student.year}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-soft hover:opacity-90"
            >
              <Calendar className="size-4" /> {t("book_now")}
            </Link>
            <Link
              to="/record"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-2 text-sm font-medium hover:bg-primary-foreground/20"
            >
              <FileText className="size-4" /> {t("quick_record")}
            </Link>
          </div>
        </div>
        <div className="absolute -end-10 -top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </section>

      {/* Quick stats */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Upcoming */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("upcoming")}
            </div>
            <Badge tone="gold">{t("today")}</Badge>
          </div>
          <div className="mt-3 font-display text-lg text-foreground">{upcomingAppointment.doctor}</div>
          <div className="mt-2 space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="size-4" /> {upcomingAppointment.date} · {upcomingAppointment.time}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4" /> {upcomingAppointment.location}
            </div>
          </div>
        </Card>

        {/* Vaccination */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("vaccination_status")}
            </div>
            <Syringe className="size-4 text-primary" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="font-display text-3xl font-semibold text-foreground">{upToDate}</div>
            <div className="text-sm text-muted-foreground">/ {vaccines.length} {t("up_to_date").toLowerCase()}</div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {vaccines.map((v) => (
              <span
                key={v.name}
                className={`size-2 rounded-full ${
                  v.status === "up_to_date"
                    ? "bg-success"
                    : v.status === "due"
                    ? "bg-warning"
                    : "bg-destructive"
                }`}
              />
            ))}
          </div>
          {overdue > 0 && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-destructive">
              <AlertTriangle className="size-3.5" /> {overdue} {t("overdue").toLowerCase()}
            </div>
          )}
        </Card>

        {/* Campaigns */}
        <Card className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("quick_campaign")}
            </div>
            <Activity className="size-4 text-primary" />
          </div>
          <div className="mt-3 font-display text-3xl font-semibold text-foreground">{campaigns.length}</div>
          <div className="text-sm text-muted-foreground">{t("eligible")}</div>
          <Link
            to="/campaigns"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {t("view_all")} <ChevronRight className="size-4 rtl:rotate-180" />
          </Link>
        </Card>
      </section>

      {/* Two columns */}
      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">{t("recent_activity")}</h2>
            <Link to="/record" className="text-sm text-primary hover:underline">{t("view_all")}</Link>
          </div>
          <Card className="divide-y divide-border p-0">
            {consultations.map((c, i) => (
              <div key={i} className="flex items-start gap-4 p-4 sm:p-5">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <CheckCircle2 className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-foreground">{c.type}</span>
                    <Badge>{c.date}</Badge>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{c.doctor}</div>
                  <p className="mt-1.5 text-sm text-foreground/80">{c.summary}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>

        <div>
          <h2 className="mb-3 font-display text-lg font-semibold text-foreground">{t("quick_campaign")}</h2>
          <div className="space-y-3">
            {campaigns.slice(0, 2).map((c) => {
              const title = lang === "fr" ? c.titleFr : lang === "ar" ? c.titleAr : c.title;
              return (
                <Card key={c.id} className="border-l-4 border-l-gold">
                  <Badge tone="gold">{c.category}</Badge>
                  <div className="mt-2 font-display text-base font-semibold text-foreground">{title}</div>
                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{c.spots} {t("spots_left")}</span>
                    <Link to="/campaigns" className="font-medium text-primary hover:underline">
                      {t("register")}
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
