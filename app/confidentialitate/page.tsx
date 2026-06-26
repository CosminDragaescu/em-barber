import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politică de Confidențialitate — EM Barber",
  robots: { index: false },
};

export default function Confidentialitate() {
  return (
    <LegalLayout title="Politică de Confidențialitate" updated={LEGAL.lastUpdated}>
      <p>
        Această politică explică modul în care {LEGAL.businessName} („operatorul",
        „noi") prelucrează datele cu caracter personal prin intermediul site-ului
        EM Barber, în conformitate cu Regulamentul (UE) 2016/679 (GDPR).
      </p>

      <h2>Operator de date</h2>
      <p>
        <strong>{LEGAL.businessName}</strong>
        <br />
        CUI: {LEGAL.cui} · {LEGAL.regCom}
        <br />
        Sediu: {LEGAL.registeredOffice}
        <br />
        Contact: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> · {SITE.phone}
      </p>

      <h2>Ce date prelucrăm</h2>
      <p>
        Site-ul este un site de prezentare și <strong>nu colectează direct date
        personale</strong> prin formulare sau conturi. Date personale pot fi
        prelucrate doar atunci când:
      </p>
      <ul>
        <li>
          ne contactezi telefonic sau pe rețelele sociale (prelucrăm datele pe
          care alegi să ni le comunici);
        </li>
        <li>
          folosești butonul „Programează-te", care te redirecționează către
          platforma externă <a href={SITE.bookingUrl}>Mero</a>, ce are propria
          politică de confidențialitate;
        </li>
        <li>
          alegi să încarci harta Google (vezi secțiunea „Cookie-uri și servicii
          terțe").
        </li>
      </ul>

      <h2>Scopuri și temei legal</h2>
      <p>
        Prelucrăm datele pentru a răspunde solicitărilor și a programa servicii
        (temei: interesul legitim și, după caz, executarea unui contract /
        consimțământul tău). Nu folosim datele pentru profilare sau marketing
        automat.
      </p>

      <h2>Cookie-uri și servicii terțe</h2>
      <p>
        Site-ul <strong>nu folosește cookie-uri proprii</strong> de analiză sau
        publicitate. Harta Google Maps este încărcată <strong>numai după ce
        apeși explicit</strong> butonul „Apasă pentru a încărca harta". În acel
        moment, Google poate seta cookie-uri conform{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Politicii de confidențialitate Google
        </a>
        . Până atunci, niciun conținut Google nu se încarcă.
      </p>

      <h2>Stocare</h2>
      <p>
        Păstrăm datele doar atât timp cât este necesar scopului pentru care au
        fost comunicate sau cât prevede legea.
      </p>

      <h2>Drepturile tale (GDPR)</h2>
      <p>
        Ai dreptul de acces, rectificare, ștergere, restricționare, opoziție și
        portabilitate a datelor, precum și dreptul de a depune o plângere la
        Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter
        Personal (ANSPDCP). Pentru exercitarea drepturilor, scrie-ne la{" "}
        <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
      </p>

      <h2>Modificări</h2>
      <p>
        Putem actualiza această politică. Versiunea curentă este cea publicată pe
        această pagină.
      </p>
    </LegalLayout>
  );
}
