# Roadmap der Informatik-Lernwelt (Klasse 5/6 · C.C.Buchner)

Dieses Dokument ist der **Wissensspeicher** für den schrittweisen Ausbau der interaktiven Lernwelt entlang des vollständigen Schulbuch-Inhaltsverzeichnisses (**8 Kapitel = 8 Inseln**, S. 6–160, inkl. Sprachförderung `38121-02` & QR-Mediencodes `38121-xx`).

---

## Überblick: Die 8 Inseln der Lernwelt

| Insel | Kapitel & Buchseiten | Unterkapitel | Status | Frontend-Ära | Wissens-Boot-Ära | Begleiter-Charakter |
|---|---|---|---|---|---|---|
| **0 · Mediatown** | **Kapitel 0** · Vorkurs Medienbildung (S. 11–24) | `0.1–0.6` (+ Grundlagen S. 6–10) | ✅ **LIVE** | Pastell-Claymorphism | Holz-Floß → Medien-Segler | Neuling → Medien-Entdecker |
| **1 · Systemia** | **Kapitel 1** · Informatiksysteme (S. 25–44) | `1.1–1.8` (`38121-22..30`) | ✅ **LIVE** | Farbenfrohe Pixel-Art × 3D-Voxel | EVA-Kutter → System-Kreuzer | System-Scout → Systemia-Techniker |
| **2 · Bit-Atoll** | **Kapitel 2** · Informationsgehalt von Daten & Codierung (S. 45–62) | `2.1` Codierung im Alltag · `2.2` Kommunikation ist codiert · `2.3` Datenspeicherung, Bits & Bytes · `2.4` Binärzahlen · `2.5` Textcodierung (ASCII) · `2.6` Üben & Vertiefen · `2.7` Alles im Blick | 🌫️ Geplant | Leuchtturm-Signale & Binär-Raster (`0`/`1`) | Binär-Funker (Morse- & ASCII-Signal-Mast) | Binär-Funker (Signal-Brille & Bit-Abzeichen) |
| **3 · Kryptonia** | **Kapitel 3** · Verschlüsselungsverfahren (S. 63–74) | `3.1` Geheimnisse bewahren · `3.2` Transposition & Substitution · `3.3` Üben & Vertiefen · `3.4` Alles im Blick | 🌫️ Geplant | Chiffrier-Atelier & Geheim-Tresor | Chiffrier-Schiff (Drehscheiben-Bug & Geheimfach) | Code-Knacker (Chiffrier-Monokel) |
| **4 · Algorithma** | **Kapitel 4** · Algorithmen (S. 75–92) | `4.1` Beschreibung von Abläufen · `4.2` Darstellung · `4.3` Regeln · `4.4` Schleifen/Wiederholungen · `4.5` Verzweigungen · `4.6` Üben & Vertiefen · `4.7` Alles im Blick | 🌫️ Geplant | Isometrische Flussdiagramm- & Zahnrad-Insel | Logik-Autopilot (Ablauf-Ruder & Schleifen-Antrieb) | Ablauf-Lotse (Flussdiagramm-Kompass) |
| **5 · Block-Hafen** | **Kapitel 5** · Programmieren mit einer visuellen Umgebung (S. 93–122) | `5.1` Scratch-Einführung · `5.2` Anweisung & Sequenz · `5.3` Schleifen · `5.4` Verzweigungen · `5.5–5.6` Testen & Verbessern · `5.7–5.8` Eigene Blöcke & Parameter · `5.9` Projekt · `5.10–5.11` Vertiefen & Überblick | 🌫️ Geplant | 3D-Code-Blöcke & Arcade-Spielwelt | Block-Baukasten-Schiff (Programmierbare Segel & Sprite-Flagge) | Block-Baumeister (Scratch-Katzen-Anstecker & Arcade-Helm) |
| **6 · Neuronia** | **Kapitel 6** · Automatisierte Prozesse & KI (S. 123–140) | `6.1` Automaten im Alltag · `6.2` Zustände & Zustandsdiagramme · `6.3` Künstliche Intelligenz · `6.4` Maschinelles Lernen & Entscheidungsbäume · `6.5` Neuronale Netze · `6.6–6.7` Vertiefen & Überblick | 🌫️ Geplant | Neon-KI-Netzwerk & Zustands-Kapseln | KI-Co-Pilot-Schiff (Sensor-Radar & Neuronen-Netz-Segel) | KI-Navigator (Holo-Visier & Neuronen-Aura) |
| **7 · Kosmopolis** | **Kapitel 7** · Informatik, Mensch & Gesellschaft (S. 141–155) | `7.1` Informatiksysteme überall · `7.2` Meine Daten – meine Verantwortung · `7.3` Daten & Gefahren im Internet · `7.4` Schutz von Daten · `7.5–7.6` Vertiefen & Überblick (+ Anhang S. 156–160) | 🌫️ Geplant | Solarpunk-Zukunftswelt | Solarpunk-Forschungsschiff (Solar-Segel & Ethik-Schild) | Informatik-Botschafter (Goldene Zukunftskrone) |

---

## Prinzipien der kontinuierlichen Evolution (Roter Faden)

1. **Einseitige Lernpfade bleiben Konstante**: Maximal 1 Übung pro Seite, kein Audio, `wordHelp` (DaZ/A2-Wörter-Hilfe inkl. Buch-Sprachförderung `38121-02`), 3-stufige `helpLadder`, gelbe `MERKE`-Boxen, Wissenscheck, Zusatz ⭐ und 3-Teile-Feedback.
2. **Ständige Weiterentwicklung von Welt, Boot & Charakter**:
   - **Welt**: Jede neue Insel bringt eine visuelle Ära mit (Pastell → Pixel/3D → Binär/Signal → Chiffre → Flussdiagramm → Arcade/Blöcke → KI-Netz → Solarpunk) und verknüpft aktiv das Vorwissen früherer Inseln (`.bridge-banner`).
   - **Wissens-Boot**: Startet als `Holz-Floß` und wächst mit jedem Stempel sichtbar mit – nach Kapitel 1 erreicht es erst **Ära 2/8** (`System-Kreuzer`), sodass die Kapitel 2–7 echten Ausbauraum bis zum `Solarpunk-Forschungsschiff` behalten.
   - **Begleiter-Charakter**: Der gewählte Tier-Begleiter (`🦊`, `🦉`, `🐼`, `🦁`, `🐨`, `🐧`) sammelt mit den Kapiteln Ausrüstung und Rangtitel (`Neuling` → `Medien-Entdecker` → `System-Scout` → `Systemia-Techniker` → `Binär-Funker` → …).
3. **Technischer Erweiterungsvertrag**:
   - Jedes neue Kapitel `N` wird als eigenständige Datei `kapN_lessons.js` (`window.KAPN_STATIONS`, `window.KAPN_BUILD_LESSON`) eingebunden und in `WORLD_CHAPTERS` auf `status:'live'` gesetzt.
   - `google_apps_script/Code.gs` erkennt neue Stationen und Kapitel (`2.x`–`7.x`) **vollautomatisch** anhand eingehender Payloads und fügt Spalten vor `Abzeichen` ein, ohne bestehende Schülerzeilen oder Lehrkraft-Spalten zu verändern.
