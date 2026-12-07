# Google Sheets Anbindung einrichten (einmalig ca. 4 Minuten)

> [!TIP]
> **Komplette Schritt-für-Schritt-Anleitung inkl. GitHub Pages, lokaler Installation & Zusammenarbeit:**
> Siehe [`ANLEITUNG_Kollegium_Einrichtung.md`](ANLEITUNG_Kollegium_Einrichtung.md).

Damit alle Auswertungen der Kinder automatisch zentral in einer Google-Tabelle landen (**ohne** JSON-Dateien einsammeln oder auswerten zu müssen) **und Spielstände an Schul-PCs später wieder geladen werden können**, richte einmalig die kostenlose Apps-Script-Brücke ein:

1. **Google-Tabelle anlegen**
   - Öffne [Google Sheets](https://sheets.google.com) und erstelle eine neue leere Tabelle (z. B. `Informatik 5-6 – Lernreise`).

2. **Apps Script einfügen**
   - Klicke in der Tabelle oben im Menü auf **Erweiterungen → Apps Script**.
   - Lösche den vorhandenen Platzhalter-Code (`function myFunction() {}`).
   - Kopiere den gesamten Inhalt der Datei [`google_apps_script/Code.gs`](google_apps_script/Code.gs) hinein und speichere (Disketten-Symbol oder `Strg + S`).

3. **Als Web-App bereitstellen**
   - Klicke oben rechts auf **Bereitstellen → Neue Bereitstellung**.
   - Klicke links auf das Zahnrad neben *Typ auswählen* und wähle **Web-App**.
   - Stelle ein:
     - **Ausführen als:** `Ich` (dein Google-Konto)
     - **Zugriff haben:** `Jeder` *(wichtig, damit die Browser der Schülerinnen und Schüler ohne Google-Login speichern und laden dürfen)*
   - Klicke auf **Bereitstellen**.
   - Erscheint beim ersten Mal die Google-Meldung *„Google hat diese App nicht überprüft“*: klicke auf **Erweitert → Zu „Unbenanntes Projekt“ (unsicher) wechseln → Zulassen**.
   - Kopiere die angezeigte **Web-App-URL** (beginnt mit `https://script.google.com/macros/s/.../exec`).

4. **URL in `config.js` eintragen**
   - Öffne in deinem GitHub-Fork (oder bei lokaler Installation im Programmordner) die Datei `config.js`.
   - Trage die kopierte URL bei `endpointUrl` ein (Vorlage siehe [`config.example.js`](config.example.js)):
     ```js
     window.PC00_CONFIG = {
       endpointUrl: 'https://script.google.com/macros/s/DEINE_ID/exec',
       autoSync: true,
       teacherLabel: 'Lehrkraft'
     };
     ```
   - Auf GitHub speicherst du die Änderung direkt über **Commit changes…** (GitHub Pages übernimmt sie innerhalb von ca. 1 Minute).

5. **Fertig – Auswertung ohne JSON!**
   - Im Tabellenblatt **`Übersicht`** siehst du für jedes Kind sofort alle Stationen (`✓` / `◐` / `○` inkl. Prozent & Sternen), Gesamt-Stempel, Gesamt-Sterne, Abzeichen und Zeitstempel.
   - Im zweiten Tabellenblatt **`Spielstaende`** werden automatisch die vollständigen Zwischenstände unter `klasse|vorname|initial` gesichert – meldet sich ein Kind eine Woche später an einem anderen Schul-PC wieder mit `Klasse + Vorname + 1. Buchstabe Nachname` an, wird sein bisheriger Spielstand automatisch wiederhergestellt und zusammengeführt.

> [!IMPORTANT]
> **Datenschutz (DSGVO):** Gib die Google-Tabelle selbst **niemals** öffentlich mit Lese- oder Schreibrechten frei – sie bleibt ausschließlich für dich und berechtigte Fachkolleginnen und -kollegen zugänglich.

---

## Update auf eine neue Version von `Code.gs` (inkl. Upgrade auf v0.8.0 für alle 5er/6er-Klassen)

Falls du `Code.gs` schon früher bereitgestellt hast, musst du die URL in `config.js` **nicht** ändern – aktualisiere einfach die bestehende Bereitstellung:

### Admin-Checkliste: Bestehende Instanz sicher upgraden (ohne Datenverlust)
1. **Sicherheitskopie der Google-Tabelle anlegen (10 Sek.):**
   - Öffne deine bestehende Google-Tabelle und wähle **Datei → Kopie erstellen** (als Backup vor dem Schema-Upgrade).
2. **`Code.gs` aktualisieren:**
   - Gehe in deiner Produktiv-Tabelle auf **Erweiterungen → Apps Script**.
   - Ersetze den kompletten Code durch die neue [`google_apps_script/Code.gs`](google_apps_script/Code.gs) und speichere (`Strg + S`).
3. **Bestehende Web-App auf „Neue Version“ umstellen (URL bleibt gleich!):**
   - Klicke rechts oben auf **Bereitstellen → Bereitstellungen verwalten**.
   - Klicke bei deiner aktiven Bereitstellung auf das **Stift-Symbol (Bearbeiten)**, stelle unter **Version** auf **Neue Version** und klicke auf **Bereitstellen**.
   - **Wichtig:** Lege *keine* komplett neue Bereitstellung an – sonst ändert sich die Web-App-URL und du müsstest `config.js` neu eintragen.
4. **Bestandsdaten & neue Reiter prüfen:**
   - Alle bisherigen Schülerzeilen, eigene Notizspalten (z. B. `Lehrkraft-Notiz`) und alle gespeicherten Spielstände in **`Spielstaende`** bleiben **100 % erhalten** (`5b|lisa|m` etc. werden unverändert weitergeführt).
   - Alte 3-Sterne-Stände werden beim nächsten Sync automatisch und verlustfrei in die neue **1–5-Sterne-/Notenskala** übersetzt.
   - In **`Übersicht`** werden automatisch `Ø Note (1–5)`, `Niveau-Mix` und `Diagnostik` ergänzt; zusätzlich entstehen die Reiter **`Leistungshistorie`** und **`Klassen-Übersicht`** (inkl. Klassen-Dropdown `5a–5c` / `6a–6d` auf GitHub Pages).
5. **Kollegium freischalten (DSGVO beachten):**
   - Gib die Google-Tabelle über **Freigeben** gezielt nur für die **Google-Konten der unterrichtenden Fachkolleginnen und -kollegen** frei (niemals „Jeder mit dem Link“!).
   - Weise Kolleginnen und Kollegen auf **Daten → Filteransichten** hin (siehe [`ANLEITUNG_Kollegium_Einrichtung.md`](ANLEITUNG_Kollegium_Einrichtung.md) Teil 0), damit alle gleichzeitig ihre Klasse auswerten können.

> [!NOTE]
> **Bestandsdaten & zukünftige Kapitel:** Beim Update bleiben alle bisherigen Schülerzeilen, Grunddaten, Spielstände in `Spielstaende` und eventuelle eigene Zusatzspalten (z. B. Notizen) vollständig erhalten. Neue Kapitel-Spalten (`1.1–1.7` sowie später `2.x+`) werden automatisch vor `Abzeichen` ergänzt, ohne dass sich deine Web-App-URL in `config.js` ändert.
