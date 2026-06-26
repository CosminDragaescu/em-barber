# EM Barber — Website Premium Barbershop

Single-page premium pentru un barbershop high-end din Galați. Mobile-first, dark
mode mat cu accente aurii, animații elegante la scroll.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Framer Motion** (animații fade-in / slide-up la scroll)
- **Lucide React** (iconițe)

## Rulare locală

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

## Personalizare

Aproape tot conținutul editabil este în [`lib/site.ts`](lib/site.ts):

- `bookingUrl` — **înlocuiește cu linkul real Mero** (folosit de toate butoanele „Programează-te Acum").
- `phone`, `whatsapp`, `instagram`, `facebook`, `address`, `hours`
- `SERVICES` — servicii și prețuri (`featured: true` adaugă badge-ul VIP)
- `GALLERY` — plăcile galeriei (momentan gradiente placeholder)

### Imagini reale

Galeria și hero-ul folosesc gradiente/texturi ca placeholder pentru a funcționa
fără dependențe externe. Înlocuiește-le cu fotografii reale folosind
`next/image` în `components/Gallery.tsx` și `components/Hero.tsx`.

## Secțiuni

1. **Hero** — titlu, subtitlu, CTA „Programează-te Acum"
2. **Servicii & Prețuri** — grid de servicii
3. **Despre Noi / Atmosferă**
4. **Galerie**
5. **Contact & Program** — adresă, program, social (Instagram, WhatsApp, Facebook)
