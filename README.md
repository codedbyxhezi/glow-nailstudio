# GLOW NAILSTUDIO – Next.js Website

Elegante One-Page-Website für GLOW NAILSTUDIO in Gauting.

## Stack

- Next.js App Router
- TypeScript
- CSS Modules
- Keine UI- oder Animationsbibliothek erforderlich

## Start

```bash
npm install
npm run dev
```

Danach `http://localhost:3000` öffnen.

## Struktur

Jede Sektion liegt in einem eigenen Komponentenordner:

- `components/Header`
- `components/Hero`
- `components/StudioIntro`
- `components/Services`
- `components/Gallery`
- `components/Reviews`
- `components/ContactSection`
- `components/FloatingActions`

## Inhalte anpassen

- Galerie-Bilder: `public/images`
- Rezensionen: `components/Reviews/Reviews.tsx`
- Leistungen: `components/Services/Services.tsx`
- Kontaktdaten: `components/ContactSection/ContactSection.tsx`

Die mitgelieferten SVG-Dateien sind Platzhalter und können unter identischem Dateinamen durch echte Fotos ersetzt werden.
