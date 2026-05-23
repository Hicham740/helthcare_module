export const student = {
  name: "Lina Bensalem",
  matricule: "20230451",
  faculty: "Faculty of Medicine — Algiers 1",
  year: "3rd year",
  bloodType: "O+",
  avatar: "LB",
};

export const upcomingAppointment = {
  type: "general" as const,
  doctor: "Dr. Khaled Mansouri",
  date: "2026-05-28",
  time: "10:30",
  location: "USTHB Medical Centre — Room 12",
};

export const vaccines = [
  { name: "Hepatitis B", status: "up_to_date", date: "2024-09-12" },
  { name: "Tetanus", status: "up_to_date", date: "2023-11-04" },
  { name: "Seasonal Flu 2026", status: "due", date: "—" },
  { name: "MMR Booster", status: "overdue", date: "2019-03-21" },
] as const;

export const allergies = [
  { name: "Penicillin", severity: "high" },
  { name: "Pollen", severity: "low" },
];

export const consultations = [
  {
    date: "2026-03-14",
    type: "General",
    doctor: "Dr. K. Mansouri",
    summary: "Seasonal allergic rhinitis. Loratadine 10 mg prescribed.",
  },
  {
    date: "2025-11-02",
    type: "Dental",
    doctor: "Dr. S. Benali",
    summary: "Routine check-up. No cavities. Cleaning performed.",
  },
  {
    date: "2025-09-18",
    type: "Nurse triage",
    doctor: "Nurse F. Hadj",
    summary: "Vitals recorded for sports clearance. All normal.",
  },
];

export const prescriptions = [
  { date: "2026-03-14", drug: "Loratadine 10 mg", posology: "1 tablet/day · 14 days", active: true },
  { date: "2025-11-02", drug: "Chlorhexidine 0.12%", posology: "Mouthwash · 7 days", active: false },
];

export const campaigns = [
  {
    id: "c1",
    title: "Seasonal Flu Vaccination 2026",
    titleFr: "Vaccination grippe saisonnière 2026",
    titleAr: "تلقيح ضد الإنفلونزا الموسمية 2026",
    desc: "Free flu shots for all enrolled students. Walk-in or book a slot.",
    descFr: "Vaccin gratuit contre la grippe pour tous les étudiants inscrits.",
    descAr: "تلقيح مجاني ضد الإنفلونزا لجميع الطلبة المسجلين.",
    eligible: true,
    spots: 124,
    until: "2026-06-15",
    category: "Vaccination",
  },
  {
    id: "c2",
    title: "Mental Health Awareness Week",
    titleFr: "Semaine de sensibilisation santé mentale",
    titleAr: "أسبوع التوعية بالصحة النفسية",
    desc: "Workshops, screenings and confidential consultations with counsellors.",
    descFr: "Ateliers, dépistages et consultations confidentielles.",
    descAr: "ورشات وفحوصات واستشارات سرية.",
    eligible: true,
    spots: 56,
    until: "2026-06-02",
    category: "Screening",
  },
  {
    id: "c3",
    title: "Cervical Cancer Screening",
    titleFr: "Dépistage du cancer du col de l'utérus",
    titleAr: "فحص سرطان عنق الرحم",
    desc: "Eligibility: female students aged 20–35. Confidential and free.",
    descFr: "Éligibilité : étudiantes 20–35 ans. Confidentiel et gratuit.",
    descAr: "للطالبات 20–35 سنة. سري ومجاني.",
    eligible: true,
    spots: 22,
    until: "2026-07-01",
    category: "Screening",
  },
  {
    id: "c4",
    title: "Tobacco Cessation Program",
    titleFr: "Programme de sevrage tabagique",
    titleAr: "برنامج الإقلاع عن التدخين",
    desc: "8-week guided program with counsellor support and follow-up.",
    descFr: "Programme guidé sur 8 semaines avec suivi.",
    descAr: "برنامج موجّه لمدة 8 أسابيع مع متابعة.",
    eligible: true,
    spots: 9,
    until: "2026-06-20",
    category: "Wellness",
  },
];

export const slots = {
  general: ["08:30", "09:00", "10:00", "11:30", "14:00", "15:30"],
  dental: ["09:00", "10:30", "13:00", "15:00"],
  psych: ["10:00", "14:00", "16:30"],
  nurse: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00"],
};
