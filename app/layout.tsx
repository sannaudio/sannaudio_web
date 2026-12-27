import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sannaudio AB – Liveljudtekniker Sanna Nordlander",
  description:
    "Sanna Nordlander är liveljudtekniker för scen och driver Sannaudio AB i Stockholm. Kontakta Sanna om liveljud till din produktion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
