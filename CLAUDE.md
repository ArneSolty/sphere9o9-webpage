# Sphere 9O9 – Webseite

Webseite der Sphere 9O9 GbR: React + TypeScript + Vite, zwei Seiten (`/` und `/impressum/`, je eigener HTML-Einstieg).
Live unter https://spherenineonine.com über GitHub Pages; Repository `ArneSolty/sphere9o9-webpage` (öffentlich).

## Deploy: nur auf ausdrückliche Anweisung

- **Jeder Push auf `main` veröffentlicht die Seite sofort** (`.github/workflows/deploy.yml`).
- Deshalb: **nie auf `main` pushen und nichts in `main` mergen, ohne dass der Nutzer es ausdrücklich sagt** („deploy“, „live schalten“, „in main übernehmen“ o. Ä.). Das gilt auch für kleine Textänderungen, z. B. am Impressum.
- Änderungen auf einem Branch machen, committen und den Branch pushen ist in Ordnung (wird nicht veröffentlicht). Danach Bescheid geben und auf das Go warten.
- Auch keinen Workflow manuell starten und keine Pages-Einstellungen ändern ohne Anweisung.

## Datenschutzerklärung aktuell halten

- `src/pages/Datenschutz.tsx` muss zur Seite passen. **Bei jedem neuen Feature, das personenbezogene Daten verarbeitet** (Formulare, eingebettete Inhalte, Karten, Videos, Analyse/Tracking, Cookies, externe Schriften oder Skripte, neue Dienstleister, anderes Hosting), die Erklärung im selben Branch ergänzen und das „Stand“-Datum anpassen.
- Gilt auch umgekehrt: Fällt ein Dienst weg, den Abschnitt entfernen.
- Firmendaten (Name, Anschrift, E-Mail, Gesellschafter) stehen nur in `src/company.ts`; Impressum und Datenschutz lesen von dort.
- Rechtliche Texte nur mit Hinweis „keine Rechtsberatung“ formulieren; unsichere Fakten (z. B. Zertifizierungen von Dienstleistern) nicht behaupten.

## Gestaltung

- **Mobile First:** zuerst für das Handy (~390 px) gestalten und prüfen, dann Desktop.
- Nur Schwarz-Weiß, **nur Dark Mode** (weiß auf schwarz, `color-scheme: dark`).
- Weißer Text muss überall mindestens 7:1 Kontrast haben, auch über dem Nebel der Startseite.

## Arbeitsweise

- `npm run lint`, `npx tsc -b` und `npm run build` vor jedem Commit.
- Commits mit der GitHub-noreply-Adresse (lokal in `.git/config` gesetzt), nie mit privater Mail.
- Issues und Pull Requests sind im Repository abgeschaltet; Branches werden lokal zusammengeführt.
- `npm run dev` startet zusätzlich `tailscale serve` (siehe `vite.config.ts`).
- GitHub CLI: `C:\Program Files\GitHub CLI\gh.exe` (nicht in jedem Terminal im PATH).

## Testen im Browser (Headless Chrome)

- Chrome headless rendert nicht schmaler als ca. 500 px: Handy-Ansicht über eine Testseite mit 390-px-`iframe` prüfen.
- Für Animationen mit GPU-Rendering prüfen (ohne `--disable-gpu`); das Software-Rendering zeigt bei großen Ebenen Kachel-Artefakte, die es im echten Browser nicht gibt.
- React baut die Seite nach dem `load`-Event auf: in Testseiten kurz warten, bevor Elemente gesucht werden.
