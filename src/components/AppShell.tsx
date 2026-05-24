import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity, Calendar, FileText, HeartHandshake, Home, Menu, X, Globe,
  Stethoscope, BedDouble, Sparkles, Building2, CreditCard, Wrench, Utensils,
  Trophy, Users, Ticket,
} from "lucide-react";
import { useState } from "react";
import { useI18n, type Lang } from "@/lib/i18n";
import { student } from "@/lib/mock-data";

const modules = [
  { key: "healthcare", to: "/", label: "module_healthcare", icon: Stethoscope, accent: "primary" },
  { key: "housing", to: "/housing", label: "module_housing", icon: BedDouble, accent: "gold" },
  { key: "activities", to: "/activities", label: "module_activities", icon: Sparkles, accent: "primary" },
] as const;

const healthcareNav = [
  { to: "/", key: "nav_dashboard", icon: Home, exact: true },
  { to: "/appointments", key: "nav_appointments", icon: Calendar },
  { to: "/record", key: "nav_record", icon: FileText },
  { to: "/campaigns", key: "nav_campaigns", icon: Activity },
  { to: "/support", key: "nav_help", icon: HeartHandshake },
] as const;

const housingNav = [
  { to: "/housing", key: "nav_h_overview", icon: Home, exact: true },
  { to: "/housing", key: "nav_h_room", icon: BedDouble },
  { to: "/housing", key: "nav_h_payments", icon: CreditCard },
  { to: "/housing", key: "nav_h_maintenance", icon: Wrench },
  { to: "/housing", key: "nav_h_meals", icon: Utensils },
] as const;

const activitiesNav = [
  { to: "/activities", key: "nav_a_overview", icon: Home, exact: true },
  { to: "/activities", key: "nav_a_clubs", icon: Users },
  { to: "/activities", key: "nav_a_events", icon: Ticket },
  { to: "/activities", key: "nav_a_sports", icon: Trophy },
  { to: "/activities", key: "nav_a_trips", icon: Building2 },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t, lang, setLang, dir } = useI18n();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const activeModule = pathname.startsWith("/housing")
    ? "housing"
    : pathname.startsWith("/activities")
    ? "activities"
    : "healthcare";

  const navItems =
    activeModule === "housing" ? housingNav : activeModule === "activities" ? activitiesNav : healthcareNav;

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      {/* Topbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((v) => !v)}
              className="rounded-md p-2 text-foreground hover:bg-muted lg:hidden"
              aria-label="Menu"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-xl bg-gradient-emerald shadow-emerald">
                <span className="font-display text-lg font-bold text-primary-foreground">N</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold text-foreground">{t("portal_name")}</div>
                <div className="hidden text-[11px] text-muted-foreground sm:block">{t("portal_tagline")}</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitcher lang={lang} setLang={setLang} />
            <div className="hidden items-center gap-2.5 rounded-full border border-border bg-card py-1 ps-1 pe-3 shadow-soft sm:flex">
              <div className="grid size-7 place-items-center rounded-full bg-gradient-gold text-xs font-semibold text-gold-foreground">
                {student.avatar}
              </div>
              <div className="text-xs">
                <div className="font-medium text-foreground">{student.name}</div>
                <div className="text-muted-foreground">{student.matricule}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Module switcher */}
        <div className="border-t border-border bg-card/40">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6">
            {modules.map((m) => {
              const active = m.key === activeModule;
              const Icon = m.icon;
              return (
                <Link
                  key={m.key}
                  to={m.to}
                  onClick={() => setOpen(false)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-gradient-emerald text-primary-foreground shadow-emerald"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4" />
                  {t(m.label)}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 z-30 mt-[108px] w-64 shrink-0 border-e border-border bg-sidebar px-3 py-6 transition-transform lg:sticky lg:top-[108px] lg:mt-0 lg:block lg:h-[calc(100vh-108px)] lg:translate-x-0 ${
            open ? "translate-x-0" : dir === "rtl" ? "translate-x-full" : "-translate-x-full"
          } ${dir === "rtl" ? "right-0" : "left-0"}`}
        >
          <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {t(`module_${activeModule}`)}
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map((item, i) => {
              const active = i === 0 ? pathname === item.to || (activeModule !== "healthcare" && pathname.startsWith(item.to)) : false;
              const Icon = item.icon;
              return (
                <Link
                  key={`${item.to}-${item.key}`}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    (activeModule === "healthcare"
                      ? item.to === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.to)
                      : active)
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }`}
                >
                  <Icon className="size-4" />
                  <span>{t(item.key)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl bg-gradient-emerald p-4 text-primary-foreground shadow-emerald">
            <div className="text-[11px] uppercase tracking-wider text-primary-foreground/70">
              {t("smart_card")}
            </div>
            <div className="mt-2 font-display text-base">{student.name}</div>
            <div className="text-xs opacity-80">{student.matricule} · {student.bloodType}</div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] opacity-90">
              <div className="size-1.5 rounded-full bg-gold animate-pulse" />
              NFC ready
            </div>
          </div>
        </aside>

        {open && (
          <div
            className="fixed inset-0 z-20 bg-foreground/20 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Main */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10">{children}</main>
      </div>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        {t("footer")}
      </footer>
    </div>
  );
}

function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const langs: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "ar", label: "ع" },
  ];
  return (
    <div className="flex items-center gap-0.5 rounded-full border border-border bg-card p-0.5 shadow-soft">
      <Globe className="ms-1.5 size-3.5 text-muted-foreground" />
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
