import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, Badge, SectionTitle } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";
import {
  Trophy,
  Music2,
  Code2,
  Palette,
  BookOpen,
  Globe2,
  MapPin,
  Calendar,
  Users,
  Ticket,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/activities")({ component: ActivitiesPage });

const clubs = [
  { id: "c1", name: "Algiers Coding Club", category: "tech", members: 312, icon: Code2 },
  { id: "c2", name: "University Choir", category: "arts", members: 84, icon: Music2 },
  { id: "c3", name: "Football — USTHB", category: "sport", members: 220, icon: Trophy },
  { id: "c4", name: "Debate Society", category: "academic", members: 47, icon: BookOpen },
  { id: "c5", name: "Fine Arts Atelier", category: "arts", members: 38, icon: Palette },
  { id: "c6", name: "Erasmus Network", category: "international", members: 156, icon: Globe2 },
];

const events = [
  {
    id: "e1",
    title: "Hackathon — Algiers Innovation 2026",
    date: "2026-06-12",
    time: "09:00",
    place: "USTHB Auditorium",
    seats: 48,
    tag: "Tech",
  },
  {
    id: "e2",
    title: "Inter-university Football Cup",
    date: "2026-06-04",
    time: "16:00",
    place: "Stade du 5 Juillet",
    seats: 12,
    tag: "Sport",
  },
  {
    id: "e3",
    title: "Spring Music Festival",
    date: "2026-05-30",
    time: "19:00",
    place: "Cité Universitaire — Amphi A",
    seats: 220,
    tag: "Arts",
  },
];

const trips = [
  { id: "t1", title: "Weekend in Tipaza", price: "DZD 1 500", date: "2026-06-08", seats: 8 },
  { id: "t2", title: "Sahara excursion — Ghardaïa", price: "DZD 6 200", date: "2026-07-02", seats: 20 },
];

function ActivitiesPage() {
  const { t } = useI18n();
  const [joined, setJoined] = useState<string[]>(["c1"]);
  const [registered, setRegistered] = useState<string[]>([]);

  const toggleJoin = (id: string) =>
    setJoined((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleRegister = (id: string) =>
    setRegistered((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <AppShell>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero p-6 text-primary-foreground sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <Badge tone="gold">{t("module_activities")}</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {t("a_hero_title")}
          </h1>
          <p className="mt-2 max-w-md text-sm opacity-90 sm:text-base">{t("a_hero_sub")}</p>
        </div>
        <div className="absolute -end-10 -top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("a_my_clubs")}</div>
          <div className="mt-2 font-display text-3xl">{joined.length}</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("a_registered")}</div>
          <div className="mt-2 font-display text-3xl">{registered.length}</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("a_points")}</div>
          <div className="mt-2 font-display text-3xl">
            240 <span className="text-sm text-muted-foreground">/ 500</span>
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <SectionTitle title={t("a_clubs")} subtitle={t("a_clubs_sub")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((c) => {
            const Icon = c.icon;
            const isJoined = joined.includes(c.id);
            return (
              <Card key={c.id}>
                <div className="flex items-start gap-3">
                  <div className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-semibold">{c.name}</div>
                    <div className="text-xs capitalize text-muted-foreground">{c.category}</div>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="size-3" /> {c.members} {t("a_members")}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => toggleJoin(c.id)}
                  className={`mt-4 w-full rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    isJoined
                      ? "bg-success/15 text-success"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {isJoined ? `✓ ${t("a_member")}` : t("a_join")}
                </button>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle title={t("a_events")} subtitle={t("a_events_sub")} />
          <div className="space-y-3">
            {events.map((e) => {
              const isReg = registered.includes(e.id);
              return (
                <Card key={e.id} className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
                    <span className="text-[10px] uppercase">{e.date.slice(5, 7)}</span>
                    <span className="font-display text-lg font-bold leading-none">
                      {e.date.slice(8, 10)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{e.title}</span>
                      <Badge tone="gold">{e.tag}</Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3" /> {e.date} · {e.time}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3" /> {e.place}
                      </span>
                      <span>· {e.seats} {t("a_seats_left")}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleRegister(e.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
                      isReg
                        ? "bg-success/15 text-success"
                        : "bg-primary text-primary-foreground hover:opacity-90"
                    }`}
                  >
                    <Ticket className="size-4" />
                    {isReg ? t("a_registered_btn") : t("a_register")}
                  </button>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <SectionTitle title={t("a_trips")} />
          <div className="space-y-3">
            {trips.map((tr) => (
              <Card key={tr.id} className="border-l-4 border-l-gold">
                <div className="font-display font-semibold">{tr.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {tr.date} · {tr.seats} {t("a_seats_left")}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-semibold text-primary">{tr.price}</span>
                  <button className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {t("a_book")}
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
