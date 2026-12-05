# DESIGN.md — Informatik-Lernreise (`#HvH Lernpfade`, Klasse 5/6)

**North Star:** *„Spielerische `#HvH Lernpfade` — einladend für Klasse 5/6, visuell klar verankert im `#HvH HUB`-Portal.“*

## 1. Gemeinsames Grundgerüst (alle 8 Inseln · Kapitel 0–7)
| Rolle | Wert | Verbindlicher Einsatz |
| :--- | :--- | :--- |
| **Portal-Canvas & Surface** | `#F2F7FA` (Bg) · `#FFFFFF` (Card) · `#F6F9FB` (Surface-2) · `#DCE6EC` (Border) | Einheitliche helle `#HvH HUB`-Portalflächen auf allen Inseln |
| **Text-Tinten (Ink)** | `#223746` (Strong) · `#526674` (Muted) | Schieferblau mit WCAG-AA-Kontrast ≥ 4,5:1 |
| **Semantik (AA)** | OK `#047857` (`#ECFDF5`) · Warn `#92400E` (`#FFFBEB`) · Bad `#BF3E2D` (`#FAE1DC`) · Orange `#C44D00` (`#FFF2E6`) | Stempel, Sterne, Hinweise, Fehlermeldungen |
| **Typografie (genau 2 Schriften)** | `'Fredoka'` (Display/Überschriften) · `'Lexend'` (Body/UI) · `ui-monospace` (Code/Pfade) | **100 % lokal** in `assets/fonts/` (`font-size-adjust: from-font`, `tabular-nums`, echte Umlaute) |
| **Tiefe & Elevation** | `1.5px solid var(--line)` + dezenter Einzelschatten `0 4px 16px rgba(34,55,70,.05)` | Ruhige Karten im Ruhezustand; taktiles Druckgefühl nur auf interaktiven Buttons/Tabs |
| **Touch & Barrierefreiheit** | Alle Controls `>= 44×44 px`, `3px` `:focus-visible`-Ring, `scroll-padding-top: 84px` | 1:1-iPad- & Tastatur-tauglich; `prefers-reduced-motion` + Pause-Toggle; A2/B1 max. 15 Wörter/Satz |

## 2. Insel-Akzent-Tabelle (identisches Grundgerüst, max. 1–2 Akzente je Insel)
| Insel / Kapitel | Primär-Akzent | Sekundär-Akzent | Charakter |
| :--- | :--- | :--- | :--- |
| **Insel 0 · Mediatown** (Kap. 0) | HvH-Blau `#006BB6` (`#005990` / `#E2F0FA`) | Teal `#0F8A6E` (`#0B6B55` / `#D6F2EA`) | Warmes Schulportal & Medien-Einstieg |
| **Insel 1 · Systemia** (Kap. 1) | HvH Technik-Navy `#1E3A5F` (`#162D4C` / `#E6EEF7`) | Smaragd `#047857` (`#065F46` / `#D6F3E9`) + `#C44D00` | Präzise Hardware-/Systemwelt ohne Violett-Drift |
| **Inseln 2–7** (Kap. 2–7) | Je 1 eigener WCAG-AA-Akzent (≥ 4,5:1) | Maximal 1 harmonischer Sekundärton | Identisches Karten-, Typo- & Button-System, nur SVG-Motive & Akzent wechseln |

## 3. Banned List (Anti-Slop-Grenzen)
- **Kein generisches AI-Violett** (`#5b46e8`), keine dritte Pixel-/Display-Schrift (`Silkscreen`), keine Punktmuster-Hintergründe (`radial-gradient` dots).
- **Keine System-Emojis in der Hub-Navigation und funktionalen UI-Controls** (Tabs, Header, Status-Pills, Haupt-Buttons, Check-Marken) — stattdessen einheitliche `16×16 px` Inline-SVGs (`stroke-width: 1.75`). Spielerische SVG-Illustrationen (Boot, Insel-Motive, Begleiter) sowie bestehende Aufgaben-Kärtchen innerhalb der Stationen bleiben erhalten.
- **Keine `border-left: 4px/5px`-Deko-Balken** an Hinweisen oder Feedback-Boxen und keine dreifach gestapelten Schatten auf ruhenden Karten.
- **Keine externen CDNs** (weder `fonts.googleapis.com` noch `cdn.jsdelivr.net`) — alle Fonts und Skripte liegen lokal unter `assets/`.

## 4. Visual Check
- Nach UI-Änderungen **1–2 Browser-Screenshot-Runden** (Desktop + iPad `820×1180`) inkl. Station-Overlay (`srcdoc`), Kontrast- und Touch-Prüfung.
