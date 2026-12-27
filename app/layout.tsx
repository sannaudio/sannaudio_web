import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sannaudio AB – Ljudtekniker | Sanna Nordlander",
  description:
    "Sanna Nordlander är Ljudtekniker för scen och driver Sannaudio AB i Stockholm. Kontakta Sanna om ljud till din produktion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
