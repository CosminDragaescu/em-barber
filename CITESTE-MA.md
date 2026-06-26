# Fișiere de pus aici (folderul /public)

Pune fișierele tale aici și site-ul le va folosi automat.

## 1. Videoclipul de fundal (pista de drift) — OBLIGATORIU pentru efectul premium
- Salvează clipul ca: **`hero-bg.mp4`** direct în acest folder.
- Recomandat: format `.mp4` (H.264), orizontal, sub ~15 MB pentru încărcare rapidă.
- Opțional, un cadru-poster: salvează `hero-poster.jpg` și setează `videoPoster: "/hero-poster.jpg"` în `lib/site.ts`.
- Până pui clipul, ruleaza un fundal cinematic animat (nu se vede „rupt").

## 2. Logo-ul EM Barber
- Salvează logo-ul ca: **`logo.png`** (de preferat PNG cu fundal transparent).
- Apoi în `lib/site.ts` schimbă `logoSrc: null` în `logoSrc: "/logo.png"`.
- Logo-ul negru e inversat automat în alb pentru fundalul închis.

## 3. Poze pentru galerie (opțional)
- Salvează pozele ca `galerie-1.jpg`, `galerie-2.jpg`, etc.
- Spune-mi și le conectez în secțiunea Galerie.
