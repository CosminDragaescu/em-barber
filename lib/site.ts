// Centralized site content & config — edit values here to customize the site.

export const SITE = {
  name: "EM Barber",
  city: "Galați",

  // ── ASSETS ────────────────────────────────────────────────
  // Logo transparent peste video. Pune /public/logo.png și setează calea aici.
  // Logo-ul negru e inversat automat în alb. `null` = lockup text alb.
  logoSrc: null as string | null,

  // Footage-ul de pe pista de drift → pune fișierul în /public/hero-bg.mp4
  videoSrc: "/hero-bg.mp4",
  videoPoster: null as string | null,

  // ── BOOKING (link real Mero) ─────────────────────────────
  bookingUrl: "https://mero.ro/p/e-m-barber",

  // ── CONTACT ──────────────────────────────────────────────
  phone: "0766 545 520",
  whatsapp: "https://wa.me/40766545520",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  address: "Strada Zidarilor 2, 800402 Galați",
  // Folosit pentru harta Google.
  mapsQuery: "E-M Barber, Strada Zidarilor 2, 800402 Galați",
  hours: [
    { day: "Luni – Vineri", value: "10:00 – 19:00" },
    { day: "Sâmbătă", value: "10:00 – 15:00" },
    { day: "Duminică", value: "Închis" },
  ],
};

// ⚠️ DATE LEGALE — completează cu datele firmei prietenului tău (barbershop-ul).
// Atât timp cât rămân cu paranteze drepte, apar ca placeholder pe site.
export const LEGAL = {
  businessName: "[Denumire firmă — ex: II Popescu Ion / EM Barber SRL]",
  legalForm: "[Forma juridică — PFA / II / SRL]",
  cui: "[CUI / CIF]",
  regCom: "[Nr. Registrul Comerțului — J.../.../... sau F.../.../...]",
  registeredOffice: "[Sediu social]",
  // Email pentru solicitări GDPR / contact legal.
  email: "[email@exemplu.ro]",
  lastUpdated: "iunie 2026",
};

// Rating agregat (de pe Mero).
export const RATING = { score: "4.99", count: 362 };

// Recenzii reale de pe Mero.
export const REVIEWS: { quote: string; name: string }[] = [
  {
    quote:
      "Talentat și foarte pasionat de munca lui. Preț bun și știe exact ce face. Recomand cu toată inima serviciile lui!",
    name: "Client Mero",
  },
  {
    quote:
      "Foarte de treabă, dedicat și pasionat de ceea ce face. Tunde rapid și primești exact tunsoarea pe care o ceri. Super mișto.",
    name: "Matei N.",
  },
  {
    quote: "Cel mai bun frizer din Galați, recomand cu încredere!",
    name: "Doroftei V.",
  },
  {
    quote:
      "O experiență de neuitat, atmosferă perfectă și un băiat de nota 10.",
    name: "Cosmin S.",
  },
  {
    quote: "Iubitul meu e foarte mulțumit de tunsoare, revine sigur.",
    name: "Georgiana M.",
  },
  {
    quote: "Băiat de 10 stele, recomand!",
    name: "Tapu R.",
  },
  { quote: "Regele.", name: "Danu D." },
  { quote: "Servicii top!", name: "Gabriel M." },
  { quote: "Cel mai bun, fără discuții.", name: "Mihai M." },
];

// Plăcile galeriei. Adaugă fotografii reale: `src: "/galerie-1.jpg"`.
export const GALLERY: { label: string; src?: string }[] = [
  { label: "Skin Fade" },
  { label: "Tuns Clasic" },
  { label: "Barbă" },
  { label: "Styling" },
  { label: "Ras Tradițional" },
  { label: "Detaliu" },
];
