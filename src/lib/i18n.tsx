import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "fr" | "ar";

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = {
  en: {
    appName: "Sehaty",
    tagline: "Student Healthcare Portal",
    ministry: "Ministry of Higher Education — University Welfare Services",
    nav_dashboard: "Dashboard",
    nav_appointments: "Appointments",
    nav_record: "Medical Record",
    nav_campaigns: "Campaigns",
    nav_help: "Mental Health",
    greeting: "Good day,",
    student: "Student",
    quick_book: "Book a visit",
    quick_book_desc: "General, dental, psychological",
    quick_record: "Open my record",
    quick_record_desc: "Allergies, vaccines, history",
    quick_campaign: "Active campaigns",
    quick_campaign_desc: "Vaccination & screening",
    upcoming: "Upcoming appointment",
    no_upcoming: "No upcoming visits",
    vaccination_status: "Vaccination status",
    up_to_date: "Up to date",
    due: "Due",
    overdue: "Overdue",
    recent_activity: "Recent activity",
    book_now: "Book now",
    view_all: "View all",
    register: "Register",
    consult_type: "Type of consultation",
    general: "General medicine",
    dental: "Dental",
    psych: "Psychological support",
    nurse: "Nurse triage",
    pick_slot: "Pick a slot",
    confirm: "Confirm appointment",
    booked: "Appointment booked",
    booked_desc: "An SMS confirmation has been sent.",
    pre_visit: "Pre-visit symptoms (optional)",
    record_title: "My medical record",
    record_sub: "FHIR R4 longitudinal record — read-only for students",
    allergies: "Allergies",
    vaccines: "Vaccinations",
    consultations: "Consultations",
    prescriptions: "Prescriptions",
    campaigns_title: "Preventive campaigns",
    campaigns_sub: "Join Ministry-approved health initiatives",
    eligible: "You are eligible",
    not_eligible: "Not eligible",
    spots_left: "spots left",
    mental_title: "Confidential support",
    mental_sub: "Anonymous ticketing — replies from licensed counsellors",
    open_ticket: "Open a confidential ticket",
    your_message: "Describe how you feel",
    send: "Send anonymously",
    sent: "Ticket received",
    sent_desc: "A counsellor will reply within 24h.",
    secured: "Encrypted end-to-end",
    cancel: "Cancel",
    today: "Today",
    tomorrow: "Tomorrow",
    learn_more: "Learn more",
    smart_card: "Smart Student Card",
    smart_card_desc: "Tap at the medical centre to check in",
    footer: "© 2026 Nexalink Technologies — Pedagogical prototype",
  },
  fr: {
    appName: "Sehaty",
    tagline: "Portail Santé Étudiant",
    ministry: "Ministère de l'Enseignement Supérieur — Œuvres Universitaires",
    nav_dashboard: "Tableau de bord",
    nav_appointments: "Rendez-vous",
    nav_record: "Dossier médical",
    nav_campaigns: "Campagnes",
    nav_help: "Santé mentale",
    greeting: "Bonjour,",
    student: "Étudiant·e",
    quick_book: "Prendre rendez-vous",
    quick_book_desc: "Généraliste, dentaire, psy",
    quick_record: "Mon dossier",
    quick_record_desc: "Allergies, vaccins, historique",
    quick_campaign: "Campagnes actives",
    quick_campaign_desc: "Vaccination & dépistage",
    upcoming: "Prochain rendez-vous",
    no_upcoming: "Aucune visite prévue",
    vaccination_status: "Statut vaccinal",
    up_to_date: "À jour",
    due: "À faire",
    overdue: "En retard",
    recent_activity: "Activité récente",
    book_now: "Réserver",
    view_all: "Tout voir",
    register: "S'inscrire",
    consult_type: "Type de consultation",
    general: "Médecine générale",
    dental: "Dentaire",
    psych: "Soutien psychologique",
    nurse: "Triage infirmier",
    pick_slot: "Choisir un créneau",
    confirm: "Confirmer le rendez-vous",
    booked: "Rendez-vous confirmé",
    booked_desc: "Un SMS de confirmation a été envoyé.",
    pre_visit: "Symptômes pré-visite (optionnel)",
    record_title: "Mon dossier médical",
    record_sub: "Dossier longitudinal FHIR R4 — lecture seule",
    allergies: "Allergies",
    vaccines: "Vaccinations",
    consultations: "Consultations",
    prescriptions: "Ordonnances",
    campaigns_title: "Campagnes préventives",
    campaigns_sub: "Rejoignez les initiatives santé du Ministère",
    eligible: "Vous êtes éligible",
    not_eligible: "Non éligible",
    spots_left: "places restantes",
    mental_title: "Soutien confidentiel",
    mental_sub: "Ticketing anonyme — réponses de conseillers diplômés",
    open_ticket: "Ouvrir un ticket confidentiel",
    your_message: "Décrivez ce que vous ressentez",
    send: "Envoyer anonymement",
    sent: "Ticket reçu",
    sent_desc: "Un conseiller répondra sous 24h.",
    secured: "Chiffré de bout en bout",
    cancel: "Annuler",
    today: "Aujourd'hui",
    tomorrow: "Demain",
    learn_more: "En savoir plus",
    smart_card: "Carte étudiant intelligente",
    smart_card_desc: "Présentez-la au centre médical pour vous enregistrer",
    footer: "© 2026 Nexalink Technologies — Prototype pédagogique",
  },
  ar: {
    appName: "صحتي",
    tagline: "بوابة الصحة الطلابية",
    ministry: "وزارة التعليم العالي — الخدمات الجامعية",
    nav_dashboard: "اللوحة الرئيسية",
    nav_appointments: "المواعيد",
    nav_record: "الملف الطبي",
    nav_campaigns: "الحملات",
    nav_help: "الصحة النفسية",
    greeting: "مرحباً،",
    student: "الطالب",
    quick_book: "حجز موعد",
    quick_book_desc: "طب عام، أسنان، نفسي",
    quick_record: "ملفي الطبي",
    quick_record_desc: "حساسية، لقاحات، تاريخ",
    quick_campaign: "الحملات النشطة",
    quick_campaign_desc: "تلقيح وفحص",
    upcoming: "الموعد القادم",
    no_upcoming: "لا توجد مواعيد قادمة",
    vaccination_status: "حالة التلقيح",
    up_to_date: "محدّث",
    due: "مستحق",
    overdue: "متأخر",
    recent_activity: "النشاط الأخير",
    book_now: "احجز الآن",
    view_all: "عرض الكل",
    register: "تسجيل",
    consult_type: "نوع الاستشارة",
    general: "طب عام",
    dental: "طب الأسنان",
    psych: "دعم نفسي",
    nurse: "فرز التمريض",
    pick_slot: "اختر موعداً",
    confirm: "تأكيد الموعد",
    booked: "تم حجز الموعد",
    booked_desc: "تم إرسال رسالة تأكيد عبر SMS.",
    pre_visit: "أعراض قبل الزيارة (اختياري)",
    record_title: "ملفي الطبي",
    record_sub: "ملف طولي وفق FHIR R4 — للقراءة فقط",
    allergies: "الحساسية",
    vaccines: "اللقاحات",
    consultations: "الاستشارات",
    prescriptions: "الوصفات الطبية",
    campaigns_title: "الحملات الوقائية",
    campaigns_sub: "انضم إلى مبادرات الوزارة الصحية",
    eligible: "أنت مؤهل",
    not_eligible: "غير مؤهل",
    spots_left: "مقاعد متبقية",
    mental_title: "دعم سري",
    mental_sub: "نظام تذاكر مجهول — ردود من مستشارين معتمدين",
    open_ticket: "افتح تذكرة سرية",
    your_message: "صف ما تشعر به",
    send: "إرسال بشكل مجهول",
    sent: "تم استلام التذكرة",
    sent_desc: "سيرد عليك مستشار خلال 24 ساعة.",
    secured: "مشفّر من الطرف إلى الطرف",
    cancel: "إلغاء",
    today: "اليوم",
    tomorrow: "غداً",
    learn_more: "اعرف المزيد",
    smart_card: "بطاقة الطالب الذكية",
    smart_card_desc: "مرّرها في المركز الطبي لتسجيل الدخول",
    footer: "© 2026 Nexalink Technologies — نموذج تعليمي",
  },
};

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
  dir: "ltr" | "rtl";
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved && dictionaries[saved]) setLangState(saved);
  }, []);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
    }
  }, [lang, dir]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (k: string) => dictionaries[lang][k] ?? dictionaries.en[k] ?? k;

  return <Ctx.Provider value={{ lang, setLang, t, dir }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
