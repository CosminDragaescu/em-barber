import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Single clean grotesque everywhere — uppercase + letter-spacing for headings,
// normal case for body. (The look from the booking button.)
const sans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EM Barber — Frizerie Premium în Galați",
  description:
    "Frizerie premium în Galați. Atenție totală la fiecare detaliu. Programează-te online.",
  openGraph: {
    title: "EM Barber — Frizerie Premium în Galați",
    description: "Atenție totală la fiecare detaliu. Galați.",
    type: "website",
    locale: "ro_RO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={sans.variable}>
      <body className="bg-ink font-sans text-bone antialiased selection:bg-white selection:text-ink">
        {children}
      </body>
    </html>
  );
}
