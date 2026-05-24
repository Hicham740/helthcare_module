import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, Badge, SectionTitle } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import { student } from "@/lib/mock-data";
import {
  BedDouble,
  Building2,
  CreditCard,
  Wrench,
  Users,
  Utensils,
  KeyRound,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/housing")({ component: HousingPage });

const room = {
  residence: "Cité Universitaire Taleb Abderrahmane",
  block: "Block C",
  floor: "3rd floor",
  number: "C-312",
  beds: 2,
  roommate: "Yacine Brahimi",
};

const payments = [
  { period: "May 2026", amount: "DZD 200", status: "paid", date: "2026-05-02" },
  { period: "April 2026", amount: "DZD 200", status: "paid", date: "2026-04-03" },
  { period: "June 2026", amount: "DZD 200", status: "due", date: "—" },
];

const tickets = [
  { id: "#H-2041", title: "Leaking faucet — bathroom", status: "in_progress", date: "2026-05-18" },
  { id: "#H-2003", title: "Broken desk lamp", status: "resolved", date: "2026-04-22" },
];

const meals = [
  { day: "Mon", lunch: "Couscous", dinner: "Chorba + bread" },
  { day: "Tue", lunch: "Rechta", dinner: "Omelette" },
  { day: "Wed", lunch: "Tajine zitoune", dinner: "Soup" },
  { day: "Thu", lunch: "Mhadjeb", dinner: "Salad bowl" },
  { day: "Fri", lunch: "Couscous", dinner: "Lentils" },
];

function HousingPage() {
  const { t } = useI18n();
  const [keyRequested, setKeyRequested] = useState(false);

  return (
    <AppShell>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero p-6 text-primary-foreground sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <Badge tone="gold">{t("module_housing")}</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {room.residence}
          </h1>
          <p className="mt-2 text-sm opacity-90 sm:text-base">
            {room.block} · {room.floor} · Room {room.number}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setKeyRequested(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-soft hover:opacity-90"
            >
              <KeyRound className="size-4" />
              {keyRequested ? t("h_key_requested") : t("h_request_key")}
            </button>
            <a
              href="#maintenance"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-2 text-sm font-medium hover:bg-primary-foreground/20"
            >
              <Wrench className="size-4" /> {t("h_report")}
            </a>
          </div>
        </div>
        <div className="absolute -end-10 -top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("h_room")}
            </span>
            <BedDouble className="size-4 text-primary" />
          </div>
          <div className="mt-3 font-display text-2xl font-semibold">{room.number}</div>
          <div className="text-sm text-muted-foreground">{room.beds} {t("h_beds")}</div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("h_roommate")}
            </span>
            <Users className="size-4 text-primary" />
          </div>
          <div className="mt-3 font-display text-base font-semibold">{room.roommate}</div>
          <div className="text-sm text-muted-foreground">3rd year · Eng.</div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("h_balance")}
            </span>
            <CreditCard className="size-4 text-primary" />
          </div>
          <div className="mt-3 font-display text-2xl font-semibold">DZD 200</div>
          <div className="text-sm text-warning-foreground">{t("h_next_due")} 05 Jun</div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("h_residence")}
            </span>
            <Building2 className="size-4 text-primary" />
          </div>
          <div className="mt-3 font-display text-base font-semibold">USTHB</div>
          <div className="text-sm text-muted-foreground">Bab Ezzouar, Algiers</div>
        </Card>
      </section>

      <section id="maintenance" className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle title={t("h_maintenance")} subtitle={t("h_maintenance_sub")} />
          <Card className="divide-y divide-border p-0">
            {tickets.map((tk) => (
              <div key={tk.id} className="flex items-start gap-4 p-4 sm:p-5">
                <div
                  className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                    tk.status === "resolved" ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"
                  }`}
                >
                  {tk.status === "resolved" ? <CheckCircle2 className="size-5" /> : <Clock className="size-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{tk.title}</span>
                    <Badge>{tk.id}</Badge>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {t("h_opened")} {tk.date}
                  </div>
                </div>
                <Badge tone={tk.status === "resolved" ? "success" : "warning"}>
                  {tk.status === "resolved" ? t("h_resolved") : t("h_in_progress")}
                </Badge>
              </div>
            ))}
            <button className="w-full p-4 text-sm font-medium text-primary hover:bg-muted">
              + {t("h_new_ticket")}
            </button>
          </Card>

          <SectionTitle
            title={t("h_meals")}
            subtitle={t("h_meals_sub")}
            action={<Badge tone="gold">{t("h_this_week")}</Badge>}
          />
          <Card className="overflow-x-auto p-0">
            <table className="min-w-full text-sm">
              <thead className="bg-muted text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-start">{t("h_day")}</th>
                  <th className="px-4 py-3 text-start">{t("h_lunch")}</th>
                  <th className="px-4 py-3 text-start">{t("h_dinner")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {meals.map((m) => (
                  <tr key={m.day}>
                    <td className="px-4 py-3 font-medium">{m.day}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <Utensils className="me-1.5 inline size-3.5" /> {m.lunch}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{m.dinner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div>
          <SectionTitle title={t("h_payments")} />
          <Card className="space-y-3 p-4">
            {payments.map((p) => (
              <div key={p.period} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <div className="text-sm font-medium">{p.period}</div>
                  <div className="text-xs text-muted-foreground">{p.amount}</div>
                </div>
                {p.status === "paid" ? (
                  <Badge tone="success">{t("h_paid")}</Badge>
                ) : (
                  <button className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground hover:opacity-90">
                    {t("h_pay_now")}
                  </button>
                )}
              </div>
            ))}
          </Card>

          <Card className="mt-4 border-l-4 border-l-gold">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-4 text-warning-foreground" />
              <div className="text-sm">
                <div className="font-semibold">{t("h_inspection")}</div>
                <div className="mt-1 text-muted-foreground">
                  {t("h_inspection_desc")}
                </div>
              </div>
            </div>
          </Card>

          <Card className="mt-4 bg-gradient-emerald text-primary-foreground">
            <div className="text-[11px] uppercase tracking-wider opacity-80">{t("h_resident_card")}</div>
            <div className="mt-2 font-display">{student.name}</div>
            <div className="text-xs opacity-80">{student.matricule} · {room.number}</div>
          </Card>
        </div>
      </section>
    </AppShell>
  );
}
