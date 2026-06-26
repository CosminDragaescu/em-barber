import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termeni și Condiții — EM Barber",
  robots: { index: false },
};

export default function Termeni() {
  return (
    <LegalLayout title="Termeni și Condiții" updated={LEGAL.lastUpdated}>
      <p>
        Prin accesarea și utilizarea site-ului EM Barber ești de acord cu
        termenii de mai jos. Site-ul este operat de{" "}
        <strong>{LEGAL.businessName}</strong> (CUI {LEGAL.cui}, {LEGAL.regCom}).
      </p>

      <h2>Obiectul site-ului</h2>
      <p>
        Site-ul are rol de <strong>prezentare</strong> a serviciilor de
        frizerie/barbering oferite în {SITE.city}. Site-ul în sine nu vinde
        produse și nu procesează plăți.
      </p>

      <h2>Programări</h2>
      <p>
        Programările se realizează prin platforma externă{" "}
        <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
          Mero
        </a>
        . Rezervarea, modificarea sau anularea unei programări sunt guvernate de
        termenii și politicile platformei Mero. Prețurile și disponibilitatea
        afișate pe Mero sunt cele valabile.
      </p>

      <h2>Proprietate intelectuală</h2>
      <p>
        Logo-ul, textele, fotografiile și elementele de design ale site-ului
        aparțin operatorului și nu pot fi reproduse fără acord scris.
      </p>

      <h2>Limitarea răspunderii</h2>
      <p>
        Depunem eforturi pentru ca informațiile de pe site (program, locație,
        recenzii) să fie corecte și actuale, dar nu garantăm absența unor erori.
        Informația oficială rămâne cea de pe pagina Mero a salonului.
      </p>

      <h2>Linkuri externe</h2>
      <p>
        Site-ul conține linkuri către servicii terțe (Mero, Google Maps, rețele
        sociale). Nu suntem responsabili de conținutul sau politicile acestor
        platforme.
      </p>

      <h2>Legea aplicabilă</h2>
      <p>
        Acești termeni sunt guvernați de legislația română. Eventualele litigii
        se soluționează de instanțele competente din România.
      </p>

      <h2>Contact</h2>
      <p>
        Pentru întrebări: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> ·{" "}
        {SITE.phone}
      </p>
    </LegalLayout>
  );
}
