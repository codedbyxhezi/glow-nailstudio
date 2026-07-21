import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GLOW NAILSTUDIO | Gauting",
  description:
    "GLOW NAILSTUDIO in Gauting – Maniküre, Pediküre und gepflegtes Nageldesign in entspannter Atmosphäre.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
