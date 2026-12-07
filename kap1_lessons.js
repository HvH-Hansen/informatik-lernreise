// Kapitel 1 – Informatiksysteme ("Systemia")
// Gemeinsame einseitige Lernpfad-Engine + alle 7 Stationen (1.1–1.7) nach Buch S. 25–43 inkl. QR-Codes 38121-22..30
(function(){
'use strict';

window.KAP1_STATIONS = [
  {
    id:'1.1', island:'kap1', route:3, place:'EVA-Hafen', title:'Das EVA-Prinzip', pages:'Buch S. 26–27',
    file:'kap1_1.1', key:'pc11_lernpfad_v2', prefix:'PC11', firstPage:'e1_info',
    icon:'⚡', x:155, y:435, motifX:92, motifY:330,
    qrCodes:['38121-22'], prereqKap0:'0.1',
    desc:'Verstehe Eingabe, Verarbeitung und Ausgabe am Hund Oskar, am Toaster und am Computer (inkl. H5P-Übung 38121-22).',
    tasks:[
      {id:'e1', label:'Aufgabe 1: EVA im Alltag & am PC', type:'pflicht', max:11, page:'e1_gap'},
      {id:'g1', label:'Aufgabe 2: Ein- & Ausgabegeräte (QR 38121-22)', type:'pflicht', max:6, page:'g1_sort'},
      {id:'a1', label:'Aufgabe 3: E, V oder A erkennen', type:'pflicht', max:6, page:'a1_sort'},
      {id:'w1', label:'Wissenscheck 1.1', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Kombi-Geräte', type:'zusatz', max:0, page:'z1_quiz'}
    ]
  },
  {
    id:'1.2', island:'kap1', route:3, place:'Bauteile-Werkstatt', title:'Woraus besteht ein Computer?', pages:'Buch S. 28–29',
    file:'kap1_1.2', key:'pc12_lernpfad_v2', prefix:'PC12', firstPage:'s1_info',
    icon:'🔧', x:295, y:260, motifX:175, motifY:150,
    qrCodes:['38121-23'], prereqKap0:'0.1',
    desc:'Öffne sicher ein PC-Gehäuse, lerne alle 9 Bauteile kennen und baue den Rechner Schritt für Schritt wieder zusammen.',
    tasks:[
      {id:'s1', label:'Aufgabe 1: Sicherheits-Checkliste', type:'pflicht', max:5, page:'s1_check'},
      {id:'p1', label:'Aufgabe 2: PC-Werkbank-Simulator', type:'pflicht', max:7, page:'p1_steps'},
      {id:'b1', label:'Aufgabe 3a: Kärtchen Teil 1 (QR 38121-23)', type:'pflicht', max:5, page:'b1_sort'},
      {id:'b2', label:'Aufgabe 3b: Kärtchen Teil 2 & Check', type:'pflicht', max:9, page:'b2_sort'},
      {id:'w1', label:'Wissenscheck 1.2', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Ausblick Maus & Tastatur', type:'zusatz', max:0, page:'z1_quiz'}
    ]
  },
  {
    id:'1.3', island:'kap1', route:3, place:'System-Markt', title:'Informatiksysteme, Hard- & Software', pages:'Buch S. 30–31',
    file:'kap1_1.3', key:'pc13_lernpfad_v2', prefix:'PC13', firstPage:'i1_info',
    icon:'📱', x:475, y:165, motifX:475, motifY:75,
    qrCodes:['38121-24'], prereqKap0:'0.4',
    desc:'Unterscheide Hardware, Software und Betriebssysteme und berate Lara, Emre, Lisa und Pia bei der Gerätewahl.',
    tasks:[
      {id:'h1', label:'Aufgabe 1: Hardware, Software & OS', type:'pflicht', max:14, page:'h1_sort'},
      {id:'b1', label:'Aufgabe 2: Geräte-Berater (QR 38121-24)', type:'pflicht', max:4, page:'b1_steps'},
      {id:'d1', label:'Aufgabe 3: Software & Dateitypen', type:'pflicht', max:6, page:'d1_sort'},
      {id:'w1', label:'Wissenscheck 1.3', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Versteckte Informatiksysteme', type:'zusatz', max:0, page:'z1_quiz'}
    ]
  },
  {
    id:'1.4', island:'kap1', route:4, place:'Passwort-Tresor', title:'Benutzerkonten & sichere Passwörter', pages:'Buch S. 32–33',
    file:'kap1_1.4', key:'pc14_lernpfad_v2', prefix:'PC14', firstPage:'p1_info',
    icon:'🔐', x:660, y:235, motifX:765, motifY:135,
    qrCodes:['38121-25'], prereqKap0:'0.5',
    desc:'Prüfe unsichere Passwörter wie „123456“, lerne den Satz-Trick und schmiede Passwörter mit der Live-Ampel.',
    tasks:[
      {id:'p1', label:'Aufgabe 1: Passwort-Check (QR 38121-25)', type:'pflicht', max:8, page:'p1_sort'},
      {id:'s1', label:'Aufgabe 2: Passwort-Schmiede (Satz-Trick)', type:'pflicht', max:4, page:'s1_steps'},
      {id:'t1', label:'Aufgabe 3: Wahr oder falsch?', type:'pflicht', max:3, page:'t1_check'},
      {id:'w1', label:'Wissenscheck 1.4', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Guillermos Konto retten', type:'zusatz', max:0, page:'z1_quiz'}
    ]
  },
  {
    id:'1.5', island:'kap1', route:4, place:'Cloud-Turm', title:'Speichermedien & Cloud', pages:'Buch S. 34–35',
    file:'kap1_1.5', key:'pc15_lernpfad_v2', prefix:'PC15', firstPage:'m1_info',
    icon:'☁️', x:825, y:350, motifX:910, motifY:245,
    qrCodes:['38121-26','38121-27','38121-28'], prereqKap0:'0.3',
    desc:'Unterscheide interne Speicher, externe Speichermedien und die Cloud – und rette Timos Erdkunde-Referat!',
    tasks:[
      {id:'m1', label:'Aufgabe 1: Speichermedien (QR 38121-26)', type:'pflicht', max:5, page:'m1_sort'},
      {id:'c1', label:'Aufgabe 2: Speichermedium vs. Cloud', type:'pflicht', max:8, page:'c1_sort'},
      {id:'t1', label:'Aufgabe 3: Timos Dateien sichern (QR 38121-27)', type:'pflicht', max:4, page:'t1_steps'},
      {id:'f1', label:'Aufgabe 4: Fabian oder Sina?', type:'pflicht', max:2, page:'f1_mc1'},
      {id:'w1', label:'Wissenscheck 1.5', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Janas USB-Stick (QR 38121-28)', type:'zusatz', max:0, page:'z1_check'}
    ]
  },
  {
    id:'1.6', island:'kap1', route:4, place:'Ordner-Archiv', title:'Der Dateimanager & Pfade', pages:'Buch S. 36–37',
    file:'kap1_1.6', key:'pc16_lernpfad_v2', prefix:'PC16', firstPage:'d1_info',
    icon:'🗂️', x:675, y:490, motifX:820, motifY:525,
    qrCodes:[], prereqKap0:'0.3',
    desc:'Beherrsche Navigationsbereich, Inhaltsbereich, exakte Dateipfade und baue ganze Ordner-Baumdiagramme.',
    tasks:[
      {id:'d1', label:'Aufgabe 1: Bereiche im Dateimanager', type:'pflicht', max:6, page:'d1_sort'},
      {id:'p1', label:'Aufgabe 2: Der Pfad im Detail', type:'pflicht', max:4, page:'p1_gap'},
      {id:'o1', label:'Aufgabe 3: Dateimanager-Simulator', type:'pflicht', max:5, page:'o1_steps'},
      {id:'b1', label:'Aufgabe 4: Rezept-Baumdiagramm', type:'pflicht', max:5, page:'b1_steps'},
      {id:'w1', label:'Wissenscheck 1.6', type:'pflicht', max:6, page:'w1_sort'},
      {id:'z1', label:'Zusatz ⭐ Sinas Foto-Pfade', type:'zusatz', max:0, page:'z1_sort'}
    ]
  },
  {
    id:'1.7', island:'kap1', route:4, place:'System-Gipfel', title:'Alles im Blick & Teste dich', pages:'Buch S. 38–43',
    file:'kap1_1.7', key:'pc17_lernpfad_v2', prefix:'PC17', firstPage:'u1_info',
    icon:'🏆', x:465, y:490, motifX:345, motifY:535,
    qrCodes:['38121-29','38121-30'], prereqKap0:'0.6',
    desc:'Verbinde alle Begriffe von Kapitel 1, prüfe Schulnetzwerk-Rechte, mach den Diagnosebogen und den Abschlusstest!',
    tasks:[
      {id:'n1', label:'Aufgabe 1: Schulnetzwerk & Rechte', type:'pflicht', max:6, page:'n1_sort'},
      {id:'b1', label:'Aufgabe 2: Begriffsnetz (QR 38121-29)', type:'pflicht', max:10, page:'b1_sort'},
      {id:'d1', label:'Aufgabe 3: Diagnosebogen (QR 38121-30)', type:'pflicht', max:0, page:'d1_self'},
      {id:'t1', label:'Aufgabe 4: Kapitel-1-Test (QR 38121-30)', type:'pflicht', max:6, page:'t1_quiz'},
      {id:'z1', label:'Zusatz ⭐ Kapitäns-Logbuch', type:'zusatz', max:0, page:'z1_text'}
    ]
  }
];

/* ================= Kompakte Kapitel-1-Definitionen ================= */
const DEFS = {
  '1.1': {
    id:'1.1', route:3, shortTitle:'Das EVA-Prinzip',
    titel:'1.1 Das EVA-Prinzip (Informatik, Klasse 5/6)',
    prefix:'PC11', qr:['38121-22'], prereqKap0:'0.1',
    bridgeText:'Du kennst aus Mediatown (0.1 Technik-Camp) schon Bildschirm, Rechner, Drucker, Tastatur und Maus. Jetzt erfährst du das Grundprinzip dahinter: EVA!',
    startText:'Hier entdeckst du, wie Hund Oskar, ein Toaster und jeder Computer nach dem EVA-Prinzip arbeiten.',
    tasks:{
      e1:{station:'alltag', type:'pflicht', parts:['gap','steps'], max:11, title:'Aufgabe 1: EVA im Alltag & am PC', prompt:'Ergänze das EVA-Prinzip am Toaster und klicke den Ablauf am Computer durch.'},
      g1:{station:'geraete', type:'pflicht', parts:['sort'], max:6, title:'Aufgabe 2: Ein- & Ausgabegeräte', prompt:'Ordne die 6 Geräte aus Buch S. 27 (QR 38121-22) nach Eingabe- und Ausgabegeräten.'},
      a1:{station:'situationen', type:'pflicht', parts:['sort'], max:6, title:'Aufgabe 3: E, V oder A erkennen', prompt:'Ordne die 6 Alltagssituationen dem richtigen Schritt des EVA-Prinzips zu.'},
      w1:{station:'check', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.1', prompt:'Teste dein Wissen zum EVA-Prinzip und erkläre ein Alltagsbeispiel.'},
      z1:{station:'zusatz', type:'zusatz', parts:['quiz','text'], max:0, title:'Zusatz ⭐ Kombi-Geräte', prompt:'Warum sind Headset und Touchscreen besondere Geräte?'}
    },
    pages:[
      {id:'e1_info', n:'i', short:'Oskar & das EVA-Prinzip', group:'1. EVA im Alltag', info:true,
        title:'Oskar arbeitet nach dem EVA-Prinzip!',
        intro:'Wie versteht ein Hund den Befehl „Sitz!“ – und was hat das mit einem Computer zu tun?',
        terms:[
          {w:'Eingabe (E)', t:'Daten oder Befehle gelangen von außen in das System (z. B. Zuruf „Sitz!“ oder Tastendruck).'},
          {w:'Verarbeitung (V)', t:'Das System denkt nach bzw. rechnet die Eingabe im Inneren aus.'},
          {w:'Ausgabe (A)', t:'Das Ergebnis wird nach außen sichtbar, hörbar oder spürbar gemacht.'},
          {w:'EDV', t:'Elektronische Datenverarbeitung – so arbeitet jeder Computer nach dem EVA-Prinzip.'},
          {w:'to compute', t:'Englisch für „berechnen“. Daher nennt man einen Computer oft auch Rechner.'}
        ],
        cards:[
          {i:'🐕', t:'Schritt 1: Eingabe', d:'Oskar hört die Anweisung „Sitz!“. Am Computer klickst du mit der Maus oder tippst auf der Tastatur.'},
          {i:'💡', t:'Schritt 2: Verarbeitung', d:'Oskar denkt kurz über die Anweisung nach. Im Computer wandelt der Rechner den Klick in eine Aktion um.'},
          {i:'🪑', t:'Schritt 3: Ausgabe', d:'Oskar setzt sich hin. Auf dem Monitor erscheint dein Text oder das geöffnete Programm.'}
        ],
        merke:{title:'Merke (Buch S. 27): Das EVA-Prinzip', sentences:[
          'Das EVA-Prinzip ist das Grundprinzip der elektronischen Datenverarbeitung (EDV).',
          'Es setzt sich aus Eingabe, Verarbeitung und Ausgabe zusammen.'
        ]}
      },
      {id:'e1_gap', n:1, short:'Toaster & Computer', group:'1. EVA im Alltag', task:'e1', part:'gap',
        title:'Aufgabe 1a: Toaster & Computer im EVA-Prinzip',
        intro:'Ergänze die Lücken (Buch S. 26 A1 & A2). Tipp: Es gibt zwei Extra-Wörter in der Bank!',
        prompt:'Wähle für jede Lücke den passenden Begriff.',
        segments:[
          'Beim Toaster (Buch S. 26 A1):', '\n',
          '1. ', {gap:'Eingabe'}, ': Brotscheiben einlegen und Hebel herunterdrücken.', '\n',
          '2. ', {gap:'Verarbeitung'}, ': Der Toaster erhitzt das Brot eine Zeit lang.', '\n',
          '3. ', {gap:'Ausgabe'}, ': Der fertige Toast springt nach oben.', '\n',
          'Beim Computer (Buch S. 26 A2):', '\n',
          'Über die ', {gap:'Tastatur'}, ' gibst du Zeichen ein. Der ', {gap:'Rechner'}, ' verarbeitet die Daten und der ', {gap:'Monitor'}, ' gibt sie sichtbar aus.'
        ],
        bank:['Eingabe','Verarbeitung','Ausgabe','Tastatur','Rechner','Monitor','Drucker','Lautsprecher'],
        tips:[
          'E-V-A steht immer für die Reihenfolge: Eingabe → Verarbeitung → Ausgabe.',
          'Schau auf Buch S. 26 unten: Tastatur (links) → Rechner (Mitte) → Monitor (rechts).'
        ]
      },
      {id:'e1_steps', n:2, short:'EVA-Pipeline-Simulator', group:'1. EVA im Alltag', task:'e1', part:'steps',
        title:'Aufgabe 1b: Die EVA-Pipeline steuern',
        intro:'Klicke im Simulator bei jeder Situation nacheinander den passenden Baustein (Eingabe → Verarbeitung → Ausgabe) an.',
        prompt:'Durchlaufe alle 5 EVA-Aktionen Schritt für Schritt.',
        simKey:'eva'
      },
      {id:'g1_sort', n:3, short:'Geräte zuordnen (QR)', group:'2. Ein- & Ausgabegeräte', task:'g1', part:'sort', qr:'38121-22',
        title:'Aufgabe 2: Ein- und Ausgabegeräte ordnen',
        intro:'Diese interaktive Übung gehört direkt zum QR-Code <b>38121-22</b> (Buch S. 27 A3)!',
        prompt:'Ordne die 6 abgebildeten Geräte aus Buch S. 27 richtig zu.',
        buckets:[
          {id:'ein', icon:'⌨️', label:'Eingabegerät (Daten hinein)'},
          {id:'aus', icon:'🖥️', label:'Ausgabegerät (Daten heraus)'}
        ],
        cards:[
          {id:'maus', icon:'🖱️', text:'Maus', b:'ein'},
          {id:'fern', icon:'📱', text:'Fernbedienung', b:'ein'},
          {id:'scan', icon:'📄', text:'Scanner', b:'ein'},
          {id:'beam', icon:'📽️', text:'Beamer (Projektor)', b:'aus'},
          {id:'druck', icon:'🖨️', text:'Drucker', b:'aus'},
          {id:'laut', icon:'🔊', text:'Lautsprecher', b:'aus'}
        ],
        tips:[
          'Überlege: Schickt der Mensch damit einen Befehl IN das Gerät (Eingabe) oder kommt Bild/Ton/Papier HERAUS (Ausgabe)?',
          'Scanner und Fernbedienung liefern Signale IN das System; Beamer, Drucker und Lautsprecher geben etwas nach außen.'
        ],
        merke:{title:'Merke (Buch S. 27)', sentences:[
          'Um Anweisungen einzugeben, zu verarbeiten und sichtbar zu machen, benötigt man entsprechende Eingabe-, Verarbeitungs- und Ausgabegeräte.'
        ]}
      },
      {id:'a1_sort', n:4, short:'E, V oder A im Alltag', group:'3. Üben & Vertiefen', task:'a1', part:'sort',
        title:'Aufgabe 3: Eingabe, Verarbeitung oder Ausgabe?',
        intro:'Ordne die 6 Beispiele aus Buch S. 38 Nr. 1 richtig zu.',
        prompt:'Welcher Schritt des EVA-Prinzips steht jeweils im Vordergrund?',
        buckets:[
          {id:'e', icon:'📥', label:'Eingabe'},
          {id:'v', icon:'⚙️', label:'Verarbeitung'},
          {id:'a', icon:'📤', label:'Ausgabe'}
        ],
        cards:[
          {id:'c1', icon:'⌨️', text:'Du tippst das Handout für dein Referat.', b:'e'},
          {id:'c2', icon:'🎤', text:'Du nimmst im Messenger eine Sprachnachricht auf.', b:'e'},
          {id:'c3', icon:'🔄', text:'Dein Smartphone aktualisiert im Inneren seine Apps.', b:'v'},
          {id:'c4', icon:'🖼️', text:'Du betrachtest Urlaubsbilder auf dem Monitor.', b:'a'},
          {id:'c5', icon:'🖨️', text:'Dein Informatik-Handout wird ausgedruckt.', b:'a'},
          {id:'c6', icon:'⏰', text:'Früh am Morgen klingelt dein Handywecker.', b:'a'}
        ],
        tips:[
          'Tippen und Mikrofonaufnahme schicken Daten IN das Gerät (Eingabe).',
          'Monitor-Bild, Papier aus dem Drucker und Weckerton kommen für dich heraus (Ausgabe). Nur das App-Update passiert unsichtbar im Inneren (Verarbeitung).'
        ]
      },
      {id:'w1_sort', n:5, short:'Check: Begriffe', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.1: Begriffe sortieren',
        intro:'Zeig, ob du die Begriffe aus Station 1.1 sicher beherrschst.',
        prompt:'Ordne die 6 Begriffe den drei EVA-Bereichen zu.',
        buckets:[
          {id:'e', icon:'📥', label:'Eingabe'},
          {id:'v', icon:'⚙️', label:'Verarbeitung'},
          {id:'a', icon:'📤', label:'Ausgabe'}
        ],
        cards:[
          {id:'w1', text:'Befehl „Sitz!“ an Oskar', b:'e'},
          {id:'w2', text:'Mausklick auf ein Programm-Icon', b:'e'},
          {id:'w3', text:'Tastendruck wird in Zeichen umgewandelt', b:'v'},
          {id:'w4', text:'Computer berechnet Ergebnis (EDV)', b:'v'},
          {id:'w5', text:'Internetseite wird auf Monitor angezeigt', b:'a'},
          {id:'w6', text:'Musik kommt aus dem Lautsprecher', b:'a'}
        ],
        tips:['Alles, was der Computer „im Kopf“ rechnet oder umwandelt, ist Verarbeitung.']
      },
      {id:'w1_self', n:6, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.1?',
        intro:'Schätze dich ehrlich ein. Das hilft dir und deiner Lehrkraft.',
        items:[
          {k:'eva', label:'Ich kann das EVA-Prinzip an einem Alltagsbeispiel erklären.'},
          {k:'dev', label:'Ich kann Eingabe- und Ausgabegeräte sicher unterscheiden.'}
        ]
      },
      {id:'w1_text', n:7, short:'Check: Alltag erklären', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Ein Alltagsgerät nach EVA erklären',
        intro:'Wähle ein Beispiel aus Buch S. 27 Nr. 1b: <b>Geldautomat</b> oder <b>Spülmaschine</b>.',
        prompt:'Beschreibe alle 3 Schritte (Eingabe, Verarbeitung, Ausgabe) in kurzen Sätzen.',
        min:14,
        starters:[
          'Bei der Spülmaschine / beim Geldautomaten ist die Eingabe …',
          'Die Verarbeitung passiert, indem …',
          'Die Ausgabe ist am Ende …'
        ],
        tips:['Nenne genau, was du drückst oder einsteckst (E), was das Gerät tut (V) und was du bekommst (A).']
      },
      {id:'z1_quiz', n:'⭐', short:'Kombi-Geräte (Quiz)', group:'Für Schnelle', task:'z1', part:'quiz', zusatz:true,
        title:'Zusatz ⭐ Headset & Touchscreen (Buch S. 38)',
        intro:'Manche Geräte gehören nicht nur in eine Schublade!',
        prompt:'Warum ist ein Smartphone-Touchscreen gleichzeitig ein Eingabe- UND ein Ausgabegerät?',
        q:'Welche Erklärung stimmt?',
        options:[
          'Weil der Bildschirm Inhalte anzeigt (Ausgabe) und gleichzeitig auf deine Finger-Tipps reagiert (Eingabe).',
          'Weil man ihn nur zur Verarbeitung benutzen kann.',
          'Weil er immer einen Drucker eingebaut hat.'
        ],
        correct:0,
        good:'Genau richtig! Auch beim Headset gilt: Mikrofon = Eingabe, Kopfhörer = Ausgabe.',
        bad:['','Ein Bildschirm verarbeitet nicht allein – er zeigt an und nimmt Berührungen auf.','Ein Smartphone hat keinen eingebauten Drucker.']
      },
      {id:'z1_text', n:'⭐', short:'Headset erklären', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Erkläre das Headset!',
        intro:'Schau dir Abbildung A auf Buch S. 38 an.',
        prompt:'Erkläre kurz, welches Teil am Headset für die Eingabe und welches für die Ausgabe sorgt.',
        min:10,
        starters:['Am Headset ist … das Eingabegerät, weil …','Die Ohrmuscheln sind das …, weil …']
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.2': {
    id:'1.2', route:3, shortTitle:'Woraus besteht ein Computer?',
    titel:'1.2 Projekt: Woraus besteht ein Computer? (Informatik, Klasse 5/6)',
    prefix:'PC12', qr:['38121-23'], prereqKap0:'0.1',
    bridgeText:'In 0.1 hast du den Rechner nur von außen gesehen. Jetzt schrauben wir ihn in Gedanken sicher auf und schauen ins Innere!',
    startText:'Hier lernst du die Sicherheitsregeln beim PC-Öffnen und alle 9 wichtigen Bauteile im Inneren kennen.',
    tasks:{
      s1:{station:'sicherheit', type:'pflicht', parts:['check'], max:5, title:'Aufgabe 1: Sicherheits-Checkliste', prompt:'Kreuze alle 5 wichtigen Sicherheitsregeln aus Buch S. 28–29 an.'},
      p1:{station:'werkbank', type:'pflicht', parts:['steps'], max:7, title:'Aufgabe 2: PC-Werkbank-Simulator', prompt:'Öffne den Rechner sicher, finde alle Bauteile und schließe das Gehäuse wieder.'},
      b1:{station:'bauteile1', type:'pflicht', parts:['sort'], max:5, title:'Aufgabe 3a: Kärtchen Teil 1', prompt:'Ordne die 5 Kern-Bauteile (QR 38121-23) ihrem Zweck zu.'},
      b2:{station:'bauteile2', type:'pflicht', parts:['sort','gap'], max:9, title:'Aufgabe 3b: Kärtchen Teil 2 & Check', prompt:'Ordne die übrigen 4 Bauteile zu und prüfe die Checkliste für den Zusammenbau.'},
      w1:{station:'check', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.2', prompt:'Ordne Bauteile nach ihrem Zweck und begründe eine Sicherheitsregel.'},
      z1:{station:'zusatz', type:'zusatz', parts:['quiz','text'], max:0, title:'Zusatz ⭐ Ausblick Tastatur & Maus', prompt:'Worauf muss man achten, wenn man eine Maus oder Tastatur aufschraubt?'}
    },
    pages:[
      {id:'s1_info', n:'i', short:'Sicher ins PC-Innere', group:'1. Vorbereitung', info:true,
        title:'Projekt: Einen Computer auseinander- und wieder zusammenbauen',
        intro:'Bevor du ein Gehäuse öffnest, zählt Sicherheit zuerst (Buch S. 28). Klicke die Wörter-Hilfe an!',
        terms:[
          {w:'Erdung', t:'Du berührst kurz ein Metallteil wie die Heizung, damit sich keine statische Elektrizität entlädt.'},
          {w:'Motherboard', t:'Die große Hauptplatine im Computer, auf der alle Bauteile zusammenlaufen.'},
          {w:'Prozessor (CPU)', t:'Das „Gehirn“ des Computers – führt Berechnungen und Befehle aus.'},
          {w:'Arbeitsspeicher (RAM)', t:'Schneller Kurzzeitspeicher für Programme, die gerade laufen.'},
          {w:'Netzteil', t:'Wandelt den Strom aus der Steckdose für die Bauteile im PC um.'},
          {w:'Grafikkarte', t:'Berechnet Bilder, Spiele und Videos für den Monitor.'}
        ],
        cards:[
          {i:'🔌', t:'1. Strom komplett trennen', d:'PC ausschalten und den Netzstecker aus der Steckdose ziehen – dieser Schritt ist lebenswichtig!'},
          {i:'⚡', t:'2. Erdung / Isolation', d:'Kurz die Heizung berühren oder passende Handschuhe tragen, damit kein Stromschlag Bauteile zerstört.'},
          {i:'📝', t:'3. Skizzen & Notizen', d:'Mache Notizen zu Kabeln und Schrauben, damit alles später wieder an seinen Platz zurückfindet.'}
        ]
      },
      {id:'s1_check', n:1, short:'Sicherheits-Check', group:'1. Vorbereitung', task:'s1', part:'check',
        title:'Aufgabe 1: Lebenswichtige Sicherheitsregeln',
        intro:'Prüfe, was du beim Auseinander- und Zusammenbauen unbedingt beachten musst (Buch S. 28–29).',
        prompt:'Kreuze genau die 5 richtigen Sicherheitsregeln an!',
        opts:[
          {t:'Der Computer muss ausgeschaltet und der Stecker aus der Steckdose gezogen sein.', ok:true},
          {t:'Zur Erdung kurz mit dem Finger die Heizung berühren oder Handschuhe anziehen.', ok:true},
          {t:'Beim Zerlegen Skizzen und Notizen machen, damit man Kabel wieder richtig einsteckt.', ok:true},
          {t:'Das Gehäuse darf man während des Betriebs mit dem Schraubenzieher öffnen.', ok:false},
          {t:'Vor dem Wiedereinschalten prüfen, ob Werkzeuge und Finger entfernt sind.', ok:true},
          {t:'Erst wenn das Gehäuse wieder geschlossen ist, darf der Rechner ans Stromnetz.', ok:true},
          {t:'Übrige Schrauben braucht man nicht mehr – sie können einfach draußen bleiben.', ok:false}
        ],
        tips:[
          'Es sind genau 5 richtige Regeln – 2 Aussagen sind gefährlicher Quatsch!',
          'Schau auf Buch S. 28 Schritt 1 und S. 29 Schritt 5.'
        ]
      },
      {id:'p1_steps', n:2, short:'PC-Werkbank-Simulator', group:'2. PC öffnen & schließen', task:'p1', part:'steps',
        title:'Aufgabe 2: Am echten Gehäuse üben',
        intro:'Arbeite dich Schritt für Schritt sicher vom Ziehen des Netzsteckers bis zum geschlossenen Gehäuse durch.',
        prompt:'Klicke im PC-Werkbank-Simulator jeweils auf das richtige Teil oder Werkzeug.',
        simKey:'pccase'
      },
      {id:'b1_sort', n:3, short:'Bauteile Teil 1 (QR)', group:'3. Einzelteile bestimmen', task:'b1', part:'sort', qr:'38121-23',
        title:'Aufgabe 3a: Die 5 Haupt-Bauteile (QR 38121-23)',
        intro:'Im Buch auf S. 29 gibt es 9 Zuordnungskärtchen unter dem Code <b>38121-23</b>. Hier sind die ersten 5!',
        prompt:'Ordne jedes Bauteil seinem genauen Zweck zu.',
        buckets:[
          {id:'strom', icon:'⚡', label:'Netzteil (Strom)'},
          {id:'platine', icon:'🟩', label:'Motherboard (Hauptplatine)'},
          {id:'cpu', icon:'🧠', label:'Prozessor (Rechnen)'},
          {id:'ram', icon:'⚡', label:'Arbeitsspeicher (Kurzzeitspeicher)'},
          {id:'hdd', icon:'💾', label:'Festplatte (Dauerspeicher)'}
        ],
        cards:[
          {id:'c1', text:'Versorgt alle Bauteile mit passendem Strom.', b:'strom'},
          {id:'c2', text:'Verbindet alle Bauteile des Computers miteinander.', b:'platine'},
          {id:'c3', text:'Führt alle Berechnungen und Befehle aus.', b:'cpu'},
          {id:'c4', text:'Merkt sich Daten nur, solange der PC läuft.', b:'ram'},
          {id:'c5', text:'Speichert Dateien und Programme dauerhaft.', b:'hdd'}
        ],
        tips:[
          'Der Prozessor ist das Rechen-Gehirn; die Festplatte speichert dauerhaft, der Arbeitsspeicher nur kurz.'
        ]
      },
      {id:'b2_sort', n:4, short:'Bauteile Teil 2 (QR)', group:'3. Einzelteile bestimmen', task:'b2', part:'sort', qr:'38121-23',
        title:'Aufgabe 3b: Weitere 4 Bauteile (QR 38121-23)',
        intro:'Ordne jetzt die restlichen 4 Zuordnungskärtchen von Buch S. 29 zu.',
        prompt:'Welcher Zweck passt zu welchem Bauteil?',
        buckets:[
          {id:'fan', icon:'🌀', label:'Prozessorlüfter'},
          {id:'gpu', icon:'🎮', label:'Grafikkarte'},
          {id:'odd', icon:'💿', label:'CD-/DVD-Laufwerk'},
          {id:'io', icon:'🔌', label:'Anschlüsse (Ein-/Ausgabe)'}
        ],
        cards:[
          {id:'k1', text:'Kühlt den Prozessor, damit er nicht überhitzt.', b:'fan'},
          {id:'k2', text:'Berechnet die Bildausgabe für den Monitor.', b:'gpu'},
          {id:'k3', text:'Liest und beschreibt runde Datenträger.', b:'odd'},
          {id:'k4', text:'Hier steckst du Maus, Tastatur oder USB-Stick ein.', b:'io'}
        ],
        tips:['„Lüfter“ sorgt für Kühlung; „Grafik“ hat mit dem Bild auf dem Monitor zu tun.']
      },
      {id:'b2_gap', n:5, short:'Checkliste Zusammenbau', group:'3. Einzelteile bestimmen', task:'b2', part:'gap',
        title:'Aufgabe 3c: Alles wieder zurück auf Anfang!',
        intro:'Wenn ein neu zusammengebauter PC nicht startet, hilft die gelbe Checkliste (Buch S. 29 Schritt 5).',
        prompt:'Ergänze die Lücken für den sicheren Neustart.',
        segments:[
          'Zum Zusammenbauen nutzt du deine eigenen ', {gap:'Skizzen'}, ' und Notizen.', '\n',
          'Vor dem Einschalten prüfst du: Wurde ein ', {gap:'Schritt'}, ' vergessen? Sind alle ', {gap:'Kabel'}, ' wieder angeklemmt?', '\n',
          'Erst wenn keine ', {gap:'Werkzeuge'}, ' mehr im PC liegen und das ', {gap:'Gehäuse'}, ' geschlossen ist, steckst du den Strom wieder ein.'
        ],
        bank:['Skizzen','Schritt','Kabel','Werkzeuge','Gehäuse','Tastatur','Spiele'],
        tips:['Alle fünf fehlenden Wörter findest du auf Buch S. 29 in der Mitte.'],
        merke:{title:'Merke (Buch S. 29)', sentences:[
          'Im Inneren eines Computers arbeiten Motherboard, Prozessor, Arbeitsspeicher, Festplatte, Grafikkarte, Lüfter, Laufwerk, Anschlüsse und Netzteil zusammen.',
          'Sicherheit geht vor: Stecker ziehen, erden, dokumentieren, kontrollieren!'
        ]}
      },
      {id:'w1_sort', n:6, short:'Check: Bauteile', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.2: Wohin gehört was?',
        intro:'Sortiere die 6 Bauteile nach ihrer Hauptaufgabe.',
        prompt:'Ordne die Bauteile in Rechnen & Bild, Speichern oder Strom & Kühlung.',
        buckets:[
          {id:'rc', icon:'🧠', label:'Rechnen & Bild'},
          {id:'sp', icon:'💾', label:'Speichern'},
          {id:'sk', icon:'⚡', label:'Strom, Kühlung & Verbindung'}
        ],
        cards:[
          {id:'a', text:'Prozessor (CPU)', b:'rc'},
          {id:'b', text:'Grafikkarte', b:'rc'},
          {id:'c', text:'Festplatte', b:'sp'},
          {id:'d', text:'Arbeitsspeicher', b:'sp'},
          {id:'e', text:'Netzteil', b:'sk'},
          {id:'f', text:'Prozessorlüfter', b:'sk'}
        ],
        tips:['Festplatte und Arbeitsspeicher sind beide Speicher – einmal dauerhaft, einmal kurzfristig.']
      },
      {id:'w1_self', n:7, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.2?',
        intro:'Bewerte dich selbst.',
        items:[
          {k:'safe', label:'Ich kenne die wichtigsten Sicherheitsregeln vor dem Öffnen eines PCs.'},
          {k:'parts', label:'Ich kann die Bauteile im PC-Gehäuse benennen und ihren Zweck erklären.'}
        ]
      },
      {id:'w1_text', n:8, short:'Check: Warum wichtig?', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Warum ist Schritt 1 lebenswichtig?',
        intro:'Erkläre kurz, warum man vor dem Öffnen unbedingt den Stecker ziehen und sich erden muss.',
        prompt:'Schreibe 2 bis 3 Sätze in eigenen Worten.',
        min:14,
        starters:['Man muss den Stecker ziehen, weil …','Die Erdung an der Heizung verhindert, dass …']
      },
      {id:'z1_quiz', n:'⭐', short:'Maus & Tastatur öffnen?', group:'Für Schnelle', task:'z1', part:'quiz', zusatz:true,
        title:'Zusatz ⭐ Ausblick: Weitere Computerteile (Buch S. 29)',
        intro:'Unten auf Buch S. 29 geht es um Tastaturen und Mäuse.',
        prompt:'Welche Geräte darf man zum Erkunden des Innenlebens einer Maus oder Tastatur verwenden?',
        q:'Wähle die richtige Antwort aus!',
        options:[
          'Nur defekte Altgeräte, die ohnehin entsorgt werden sollen – sie könnten danach nicht mehr funktionieren.',
          'Jede nagelneue Tastatur im Computerraum der Schule.',
          'Geräte, die noch am Strom angeschlossen sind.'
        ],
        correct:0,
        good:'Richtig! Beim Aufschrauben von Maus oder Tastatur gehen oft Kleinteile oder Clips kaputt.',
        bad:['','Schulgeräte dürfen nicht zerstört werden!','Niemals unter Strom öffnen!']
      },
      {id:'z1_text', n:'⭐', short:'Checkliste ergänzen', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Eigener Checklisten-Punkt',
        intro:'Auf dem gelben Zettel (Buch S. 29) steht unten noch „- …“.',
        prompt:'Welche dritte Prüffrage würdest du selbst auf die Checkliste schreiben?',
        min:8,
        starters:['Mein dritter Checklisten-Punkt lautet: …']
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.3': {
    id:'1.3', route:3, shortTitle:'Informatiksysteme, Hard- & Software',
    titel:'1.3 Informatiksysteme, Hardware und Software (Informatik, Klasse 5/6)',
    prefix:'PC13', qr:['38121-24'], prereqKap0:'0.4',
    bridgeText:'Aus Mediatown (0.4 Schreib-Studio & 0.6 Show-Bühne) kennst du schon Schreib- und Präsentationsprogramme. Heute siehst du, wie Hardware, Software und Betriebssystem zusammenwirken!',
    startText:'Entdecke verschiedene Informatiksysteme und hilf Emre, Lisa, Pia und Lara bei der Geräte-Auswahl.',
    tasks:{
      h1:{station:'hwsw', type:'pflicht', parts:['sort','gap'], max:14, title:'Aufgabe 1: Hardware, Software & Betriebssystem', prompt:'Unterscheide Hardware, Software und Betriebssysteme.'},
      b1:{station:'berater', type:'pflicht', parts:['steps'], max:4, title:'Aufgabe 2: Geräte-Berater (QR 38121-24)', prompt:'Berate Emre, Lisa, Pia und Lara beim Gerätekauf.'},
      d1:{station:'dateien', type:'pflicht', parts:['sort'], max:6, title:'Aufgabe 3: Software & Dateitypen', prompt:'Ordne Dateitypen (S. 40 Nr. 8) der passenden Software zu.'},
      w1:{station:'check', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.3', prompt:'Ordne Informatiksysteme nach Einsatzgebiet und berate Lara schriftlich.'},
      z1:{station:'zusatz', type:'zusatz', parts:['quiz','text'], max:0, title:'Zusatz ⭐ Versteckte Systeme & Smart Home', prompt:'Erkenne alltägliche Informatiksysteme (Buch S. 39 Nr. 7).'}
    },
    pages:[
      {id:'i1_info', n:'i', short:'Was ist ein Informatiksystem?', group:'1. Informatiksysteme', info:true,
        title:'Informatiksysteme, Hardware und Software',
        intro:'Lara sucht ein digitales Gerät, das sie überall mitnehmen kann (Buch S. 30). Was ist allen Informatiksystemen gemeinsam?',
        terms:[
          {w:'Informatiksystem', t:'Ein elektrisches Gerät mit Bauteilen und Programmen, das über Netzwerke Informationen austauscht und nach dem EVA-Prinzip arbeitet.'},
          {w:'Wearable', t:'Englisch „to wear“ = tragen. Kleine Informatiksysteme am Körper, z. B. Smartwatch oder VR-Brille.'},
          {w:'Hardware', t:'Alle Bauteile eines Informatiksystems, die man sehen und anfassen kann.'},
          {w:'Software', t:'Alle Programme bzw. Apps auf einem Gerät (kann man nicht anfassen!).'},
          {w:'Betriebssystem', t:'Die wichtigste Software (z. B. Windows, Linux, Android, iOS). Ohne sie funktioniert das System nicht.'}
        ],
        cards:[
          {i:'🖥️', t:'PC & Laptop', d:'Der PC steht fest am Schreibtisch; ein Laptop (Notebook) lässt sich mit Akku überallhin mitnehmen.'},
          {i:'📱', t:'Tablet & Smartphone', d:'Kompakte Touch-Geräte für unterwegs, Fotos, Nachrichten und schnelle Recherchen.'},
          {i:'⌚', t:'Wearable', d:'Tragbare Technik am Körper wie eine Smartwatch (Schritte, Puls) oder eine VR-Brille.'}
        ],
        merke:{title:'Merke (Buch S. 31): Körper und Seele', sentences:[
          'Hardware nennt man alle Bauteile, die man anfassen kann. Software sind Programme bzw. Apps.',
          'Betriebssysteme sorgen dafür, dass Hardware und Software miteinander funktionieren.'
        ]}
      },
      {id:'h1_sort', n:1, short:'Hardware vs. Software', group:'2. Hard- & Software', task:'h1', part:'sort',
        title:'Aufgabe 1a: Hardware, Software oder Betriebssystem?',
        intro:'Merke: Hardware kann man anfassen, Software nicht! (Buch S. 31)',
        prompt:'Sortiere die 9 Begriffe in die richtige Kategorie.',
        buckets:[
          {id:'hw', icon:'🔩', label:'Hardware (anfassbar)'},
          {id:'sw', icon:'🧩', label:'Software (Programme / Apps)'},
          {id:'os', icon:'⚙️', label:'Betriebssystem (Chef-Software)'}
        ],
        cards:[
          {id:'h1', text:'Tastatur & Maus', b:'hw'},
          {id:'h2', text:'Prozessor & Festplatte', b:'hw'},
          {id:'h3', text:'Smartwatch-Gehäuse', b:'hw'},
          {id:'s1', text:'Textverarbeitung (z. B. Writer/Word)', b:'sw'},
          {id:'s2', text:'Webbrowser (z. B. Firefox)', b:'sw'},
          {id:'s3', text:'Präsentations-App', b:'sw'},
          {id:'o1', text:'Windows', b:'os'},
          {id:'o2', text:'Linux', b:'os'},
          {id:'o3', text:'Android / iOS', b:'os'}
        ],
        tips:[
          'Hardware sind Geräte oder Bauteile aus Metall/Plastik. Programme & Apps sind Software.',
          'Windows, Linux und Android/iOS sind besondere Software: die Betriebssysteme.'
        ]
      },
      {id:'h1_gap', n:2, short:'Aufgaben des Betriebssystems', group:'2. Hard- & Software', task:'h1', part:'gap',
        title:'Aufgabe 1b: Warum geht ohne Betriebssystem nichts?',
        intro:'Ergänze den Merksatz aus Buch S. 31.',
        prompt:'Fülle die 5 Lücken mit den passenden Begriffen.',
        segments:[
          'Ein elektrisches Gerät, das Informationen austauscht und nach dem EVA-Prinzip arbeitet, nennt man ', {gap:'Informatiksystem'}, '.', '\n',
          'Hardware und ', {gap:'Software'}, ' gehören zusammen wie Körper und Seele.', '\n',
          'Die wichtigste Software ist das ', {gap:'Betriebssystem'}, '. Es sorgt dafür, dass Programme geöffnet werden, alle ', {gap:'Bauteile'}, ' miteinander funktionieren und der ', {gap:'Internetzugang'}, ' klappt.'
        ],
        bank:['Informatiksystem','Software','Betriebssystem','Bauteile','Internetzugang','Bildschirm','Passwort'],
        tips:['Schau im blauen/gelben Kasten auf Buch S. 31 nach.']
      },
      {id:'b1_steps', n:3, short:'Geräte-Berater (QR)', group:'3. Geräte auswählen', task:'b1', part:'steps', qr:'38121-24',
        title:'Aufgabe 2: Kaufberatung im Fachgeschäft (QR 38121-24)',
        intro:'Emre, Lisa, Pia und Lara brauchen deine Hilfe (Buch S. 30 A2 & S. 31 Aufgabe 1).',
        prompt:'Wähle für jede Person das passende Informatiksystem aus!',
        simKey:'advisor'
      },
      {id:'d1_sort', n:4, short:'Software & Dateitypen', group:'3. Geräte auswählen', task:'d1', part:'sort',
        title:'Aufgabe 3: Welcher Dateityp gehört zu welcher Software?',
        intro:'Aus Buch S. 40 Nr. 8c: Jede Software erkennt nur bestimmte Dateiendungen!',
        prompt:'Ordne die 6 Dateiendungen den passenden Aufgaben zu.',
        buckets:[
          {id:'text', icon:'📝', label:'Texte schreiben (.docx / .odt / .txt)'},
          {id:'calc', icon:'📊', label:'Tabellen & Diagramme'},
          {id:'pres', icon:'📽️', label:'Präsentationen gestalten'},
          {id:'web', icon:'🌐', label:'Internetseiten darstellen'}
        ],
        cards:[
          {id:'d1', text:'.docx (Textdokument)', b:'text'},
          {id:'d2', text:'.odt (OpenDocument-Text)', b:'text'},
          {id:'d3', text:'.txt (Einfache Textdatei)', b:'text'},
          {id:'d4', text:'.xlsx (Tabellenkalkulation)', b:'calc'},
          {id:'d5', text:'.pptx (Präsentation)', b:'pres'},
          {id:'d6', text:'.html (Webseite)', b:'web'}
        ],
        tips:[
          '.pptx steht für PowerPoint-Präsentationen, .xlsx für Excel-Tabellen, .html für Webseiten.'
        ]
      },
      {id:'w1_sort', n:5, short:'Check: Einsatz & Geräte', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.3: Welches Gerät passt?',
        intro:'Aus Buch S. 38 Nr. 2: Ordne jedem Informatiksystem seinen typischen Einsatzzweck zu.',
        prompt:'Ziehe oder klicke jedes Merkmal zum passenden System.',
        buckets:[
          {id:'desk', icon:'🖥️', label:'PC / Laptop'},
          {id:'mob', icon:'📱', label:'Smartphone / Tablet'},
          {id:'wear', icon:'⌚', label:'Wearable (Smartwatch / VR)'}
        ],
        cards:[
          {id:'x1', text:'Fester Arbeitsplatz mit großem Monitor (Büro / Computerraum)', b:'desk'},
          {id:'x2', text:'Lange Referate tippen & flexibel mitnehmen (Akku + Tastatur)', b:'desk'},
          {id:'x3', text:'Unterwegs telefonieren, chatten & Fotos machen', b:'mob'},
          {id:'x4', text:'Bequem auf dem Sofa lesen oder zeichnen per Touch', b:'mob'},
          {id:'x5', text:'Beim Joggen Schritte & Puls direkt am Handgelenk messen', b:'wear'},
          {id:'x6', text:'In virtuelle 3D-Welten eintauchen (VR-Brille)', b:'wear'}
        ],
        tips:['Überlege, wo man eine richtige Tastatur braucht und was man direkt am Körper trägt.']
      },
      {id:'w1_self', n:6, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.3?',
        intro:'Schätze dich ehrlich ein.',
        items:[
          {k:'hwsw', label:'Ich kann Hardware, Software und Betriebssysteme unterscheiden.'},
          {k:'choice', label:'Ich kann begründen, welches Gerät für welche Aufgabe sinnvoll ist.'}
        ]
      },
      {id:'w1_text', n:7, short:'Check: Tipp für Lara', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Empfehlung für Lara begründen',
        intro:'Lara hält nächste Woche ein Informatik-Referat und recherchiert dafür (Buch S. 30 A2).',
        prompt:'Welches Informatiksystem empfiehlst du Lara? Nenne einen Vorteil und einen Nachteil.',
        min:15,
        starters:[
          'Ich empfehle Lara ein …, weil …',
          'Ein Vorteil für das Referat ist …',
          'Ein Nachteil im Vergleich zu einem anderen Gerät wäre …'
        ]
      },
      {id:'z1_quiz', n:'⭐', short:'Smart Home & Alltag', group:'Für Schnelle', task:'z1', part:'quiz', zusatz:true,
        title:'Zusatz ⭐ Versteckte Informatiksysteme (Buch S. 39 Nr. 7)',
        intro:'Auch Ticketautomat, Spielekonsole, Navi und Saugroboter sind Informatiksysteme!',
        prompt:'Auf dem Bild unten rechts auf Buch S. 39 steuert jemand Licht, Temperatur und Haushaltsgeräte per Smartphone. Wie heißt dieses System?',
        q:'Welcher Fachbegriff passt dazu?',
        options:[
          'Smart Home (intelligentes Zuhause)',
          'Motherboard',
          'Desktop-Zwischenablage'
        ],
        correct:0,
        good:'Super gewusst! Im Smart Home sind Haushaltsgeräte vernetzt und arbeiten nach dem EVA-Prinzip.',
        bad:['','Das Motherboard sitzt im Computergehäuse.','Das hat nichts mit Haussteuerung zu tun.']
      },
      {id:'z1_text', n:'⭐', short:'Alltag entdecken', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Informatiksysteme in deinem Alltag',
        intro:'Denke an deinen Schulweg, das Einkaufen oder das Wohnzimmer.',
        prompt:'Nenne 2 weitere versteckte Informatiksysteme aus dem Alltag und erkläre kurz, was sie tun.',
        min:12,
        starters:['Ein verstecktes Informatiksystem ist …, denn es …','Ein zweites Beispiel ist …']
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.4': {
    id:'1.4', route:4, shortTitle:'Benutzerkonten & sichere Passwörter',
    titel:'1.4 Benutzerkonten und sichere Passwörter (Informatik, Klasse 5/6)',
    prefix:'PC14', qr:['38121-25'], prereqKap0:'0.5',
    bridgeText:'In Mediatown (0.5 Detektiv-Labor & 0.4 Schreib-Studio) hast du bereits auf Datenschutz geachtet. Jetzt schützt du deine Benutzerkonten mit starken Passwörtern!',
    startText:'Hilf Guillermo und Max: Enttarne unsichere Passwörter und lerne den genialen Satz-Trick!',
    tasks:{
      p1:{station:'check', type:'pflicht', parts:['sort'], max:8, title:'Aufgabe 1: Passwort-Check (QR 38121-25)', prompt:'Sortiere die 8 Passwörter nach Sicher und Unsicher.'},
      s1:{station:'schmiede', type:'pflicht', parts:['steps'], max:4, title:'Aufgabe 2: Passwort-Schmiede', prompt:'Wende den Satz-Trick an, variiere für Apps und teste ein eigenes starkes Passwort.'},
      t1:{station:'wahrfalsch', type:'pflicht', parts:['check'], max:3, title:'Aufgabe 3: Wahr oder falsch?', prompt:'Prüfe alle 6 Aussagen aus Buch S. 38 Nr. 3.'},
      w1:{station:'wissenscheck', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.4', prompt:'Ordne Passwort-Regeln zu und erkläre Max, warum „Max2009“ unsicher ist.'},
      z1:{station:'zusatz', type:'zusatz', parts:['quiz','text'], max:0, title:'Zusatz ⭐ Guillermos Konto retten', prompt:'Gib Guillermo Tipps und nenne 3 Passwörter, die du nie verwenden darfst.'}
    },
    pages:[
      {id:'p1_info', n:'i', short:'Guillermos Problem & Regeln', group:'1. Sichere Passwörter', info:true,
        title:'Benutzerkonten und Merkmale sicherer Passwörter',
        intro:'Guillermo nutzt überall „123456“ – plötzlich verschickt sein Konto fremde Nachrichten! (Buch S. 32)',
        terms:[
          {w:'Benutzerkonto', t:'Ein geschlossener Bereich (z. B. Schul-Account, Messenger), in dem persönliche Daten geschützt liegen.'},
          {w:'Benutzername', t:'Dein Anmeldename (z. B. Vor- und Nachname, Kunstname oder E-Mail-Adresse).'},
          {w:'Passwort', t:'Geheimer Schlüssel aus Zeichen, der Fremde aussperrt.'},
          {w:'Sonderzeichen', t:'Zeichen wie !, ?, €, §, : oder # – machen Passwörter viel stärker.'},
          {w:'Tastaturfolge', t:'Zeichen direkt nebeneinander wie „123456“, „qwertz“ oder „asdf“ – für Hacker sofort zu erraten!'}
        ],
        cards:[
          {i:'✅', t:'Mindestens 10 Zeichen!', d:'Je länger ein Passwort ist, desto schwerer lässt es sich knacken.'},
          {i:'🔀', t:'Bunter Zeichen-Mix', d:'Groß- und Kleinbuchstaben, Ziffern und Sonderzeichen kombinieren (z. B. z/4§AabC).'},
          {i:'🚫', t:'Keine persönlichen Daten!', d:'Keine Namen (Haustiere, Familie), keine Geburtstage, keine Wörterbuch-Wörter oder Folgen wie 123 / !Hallo1.'}
        ]
      },
      {id:'p1_sort', n:1, short:'Passwort-Check (QR)', group:'1. Sichere Passwörter', task:'p1', part:'sort', qr:'38121-25',
        title:'Aufgabe 1: Sicher oder unsicher? (QR 38121-25)',
        intro:'Enthält alle 4 Beispiele aus Buch S. 33 A2 (QR 38121-25) plus 4 klassische Fallen aus S. 32–33!',
        prompt:'Prüfe Länge (mind. 10 Zeichen), Groß-/Kleinschreibung, Ziffern, Sonderzeichen und persönliche Daten.',
        buckets:[
          {id:'ok', icon:'🛡️', label:'Sicher (erfüllt alle Regeln)'},
          {id:'bad', icon:'🚨', label:'Unsicher (leicht zu knacken!)'}
        ],
        cards:[
          {id:'a', text:'€Info5ist1toll1', b:'ok'},
          {id:'b', text:'J!dbIT1fsP', b:'ok'},
          {id:'c', text:'SigMu09:00UibFZ!', b:'ok'},
          {id:'d', text:'789', b:'bad'},
          {id:'e', text:'789xyz', b:'bad'},
          {id:'f', text:'!Hallo1', b:'bad'},
          {id:'g', text:'Max2009', b:'bad'},
          {id:'h', text:'qwertz123', b:'bad'}
        ],
        tips:[
          'Zähle nach: Mindestens 10 Zeichen! „!Hallo1“ hat nur 7 Zeichen und ein Wörterbuch-Wort.',
          '„€Info5ist1toll1“ (15 Zeichen), „J!dbIT1fsP“ (10 Zeichen) und „SigMu09:00UibFZ!“ (16 Zeichen) haben alle 4 Zeichenarten!'
        ]
      },
      {id:'s1_info', n:'i', short:'Der Satz-Trick & Variieren', group:'2. Tipps & Tricks', info:true,
        title:'So merkst du dir ein starkes Passwort leicht!',
        intro:'Wie soll man sich so ein Zeichen-Wirrwarr merken? Mit dem Satz-Trick (Buch S. 33)!',
        cards:[
          {i:'💬', t:'1. Merksatz ausdenken', d:'Beispiel: „Montags um 09:00 Uhr Informatikunterricht bei Frau Zeisig!“'},
          {i:'✂️', t:'2. Anfangsbuchstaben + Zahlen + Zeichen', d:'Aus jedem Wort der Anfang, dazu Uhrzeit & Satzzeichen → Mu09:00UibFZ!'},
          {i:'🧩', t:'3. Für jede App variieren', d:'Erste 3 Buchstaben der App davor: Signal → SigMu09:00UibFZ! · Amazon → AmaMu09:00UibFZ!'}
        ],
        merke:{title:'Merke (Buch S. 33)', sentences:[
          'Benutzerkonten bestehen meistens aus einem Benutzernamen und einem Passwort.',
          'Passwörter sollten sicher und trotzdem leicht zu merken sein.'
        ]}
      },
      {id:'s1_steps', n:2, short:'Passwort-Schmiede', group:'2. Tipps & Tricks', task:'s1', part:'steps',
        title:'Aufgabe 2: Die interaktive Passwort-Schmiede',
        intro:'Wende den Satz-Trick bei Max (Buch S. 33 Nr. 1b) an und prüfe ein eigenes Passwort mit der Live-Ampel!',
        prompt:'Meistere alle 4 Schmiede-Aufgaben Schritt für Schritt.',
        simKey:'pwforge'
      },
      {id:'t1_check', n:3, short:'Wahr oder falsch?', group:'3. Regeln prüfen', task:'t1', part:'check',
        title:'Aufgabe 3: Wahr oder falsch? (Buch S. 38 Nr. 3)',
        intro:'Kreuze genau die Aussagen an, die <b>WAHR</b> sind!',
        prompt:'Achtung: Es gibt 3 wahre und 3 falsche Aussagen!',
        opts:[
          {t:'a) Je länger, desto unsicherer wird ein Passwort.', ok:false},
          {t:'b) Kleinbuchstaben reichen für ein Passwort nicht aus.', ok:true},
          {t:'c) Pauls Passwort „Paul123“ erfüllt alle Sicherheitsvorgaben.', ok:false},
          {t:'d) Susis Kennwort „isusmaus1“ erfüllt alle Sicherheitsvorgaben.', ok:false},
          {t:'e) Viele verschiedene Zeichenarten (Ziffern, Groß/Klein, Sonderzeichen) stärken ein Passwort – nicht nur Punkte.', ok:true},
          {t:'f) Passwörter sollte man nicht ungeschützt auf Zettel notieren, sondern mit dem Satz-Trick merken.', ok:true}
        ],
        tips:[
          'Je länger ein Passwort, desto SICHERER ist es. „Paul123“ hat den eigenen Namen + 123. „isusmaus1“ hat keine Großbuchstaben, keine Sonderzeichen und nur 9 Zeichen!'
        ]
      },
      {id:'w1_sort', n:4, short:'Check: Gut vs. Falle', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.4: Gute Praxis oder Gefahr?',
        intro:'Prüfe, was dein Benutzerkonto schützt und was ein Risiko ist.',
        prompt:'Sortiere alle 6 Karten.',
        buckets:[
          {id:'good', icon:'✅', label:'Gute Passwort-Praxis'},
          {id:'bad', icon:'⚠️', label:'Risiko / Unsicher'}
        ],
        cards:[
          {id:'r1', text:'Für jedes Benutzerkonto ein eigenes Passwort variieren', b:'good'},
          {id:'r2', text:'Den Satz-Trick mit Zahlen und Sonderzeichen nutzen', b:'good'},
          {id:'r3', text:'Mindestens 10 Zeichen inkl. Groß- und Kleinschreibung wählen', b:'good'},
          {id:'r4', text:'Das Passwort auf einen Zettel an den Monitor kleben', b:'bad'},
          {id:'r5', text:'Den Namen des eigenen Haustiers + Geburtsjahr nehmen', b:'bad'},
          {id:'r6', text:'Überall exakt dasselbe einfache Passwort verwenden', b:'bad'}
        ],
        tips:['Denke an Guillermo vom Kapitel-Einstieg: Überall dasselbe schwache Passwort führt zum Konto-Klau!']
      },
      {id:'w1_self', n:5, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.4?',
        intro:'Schätze dich selbst ein.',
        items:[
          {k:'judge', label:'Ich kann erkennen, ob ein Passwort sicher oder unsicher ist.'},
          {k:'trick', label:'Ich kann mit dem Satz-Trick eigene sichere Passwörter bilden.'}
        ]
      },
      {id:'w1_text', n:6, short:'Check: Max beraten', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Warum hat Fabian recht? (Buch S. 33 Nr. 1a)',
        intro:'Max nutzt für Instagram das Passwort <b>Max2009</b>. Fabian sagt: „Das ist nicht besonders sicher.“',
        prompt:'Begründe ausführlich, was an „Max2009“ unsicher ist und mach einen besseren Vorschlag mit Max’ Satz-Trick!',
        min:16,
        starters:[
          'Fabian hat recht, weil „Max2009“ …',
          'Außerdem fehlen … und es ist zu …',
          'Ein besseres Passwort nach dem Satz-Trick wäre …'
        ]
      },
      {id:'z1_quiz', n:'⭐', short:'Guillermos Notfall-Plan', group:'Für Schnelle', task:'z1', part:'quiz', zusatz:true,
        title:'Zusatz ⭐ Was muss Guillermo sofort tun?',
        intro:'Fremde schicken bereits Nachrichten über Guillermos Konto (Buch S. 32).',
        prompt:'Welche Maßnahme hilft ihm sofort und dauerhaft?',
        q:'Wähle die beste Lösung!',
        options:[
          'Bei allen Konten sofort verschiedene, starke Passwörter (mind. 10 Zeichen, Satz-Trick) neu setzen und seine Freundin warnen.',
          'Das Passwort einfach in „654321“ ändern.',
          'Nichts tun – nach zwei Tagen hört das von allein auf.'
        ],
        correct:0,
        good:'Genau! Überall individuelle, starke Passwörter vergeben stoppt den Fremdzugriff.',
        bad:['','„654321“ ist wieder eine unsichere Zahlenfolge!','Abwarten schützt deine Daten leider nicht.']
      },
      {id:'z1_text', n:'⭐', short:'3 Tabu-Passwörter', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Deine 3 persönlichen Tabu-Passwörter (Buch S. 33 Nr. 2b)',
        intro:'Schreibe natürlich NICHT dein echtes Passwort auf!',
        prompt:'Nenne 3 typische Passwort-Arten, die du persönlich niemals nehmen solltest, und begründe kurz.',
        min:14,
        starters:['1. Ich würde niemals … nehmen, weil …','2. Ebenfalls unsicher ist …, da …','3. Drittens vermeide ich …']
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.5': {
    id:'1.5', route:4, shortTitle:'Speichermedien & Cloud',
    titel:'1.5 Speichermedien (Informatik, Klasse 5/6)',
    prefix:'PC15', qr:['38121-26','38121-27','38121-28'], prereqKap0:'0.3',
    bridgeText:'Aus Mediatown (0.3 Explorer-Zentrale) kennst du schon Dateien und gute Dateinamen. Jetzt lernst du die verschiedenen Speicherorte – von der Festplatte bis zur Cloud!',
    startText:'Hilf Timo beim Speichern seines Erdkunde-Referats und rette Janas verlorene Daten!',
    tasks:{
      m1:{station:'medien', type:'pflicht', parts:['sort'], max:5, title:'Aufgabe 1: Speichermedien (QR 38121-26)', prompt:'Ordne die 5 abgebildeten Speichermedien (Buch S. 34 A1) zu.'},
      c1:{station:'cloud', type:'pflicht', parts:['sort'], max:8, title:'Aufgabe 2: Speichermedium vs. Cloud', prompt:'Ordne die 8 Vor- und Nachteile (Buch S. 35 A2) zu.'},
      t1:{station:'timo', type:'pflicht', parts:['steps'], max:4, title:'Aufgabe 3: Timos Dateien sichern (QR 38121-27)', prompt:'Benenne Bild und Textdatei sinnvoll und speichere sie im passenden Ordner.'},
      f1:{station:'vergleich', type:'pflicht', parts:['mc1','mc2'], max:2, title:'Aufgabe 4: Fabian oder Sina?', prompt:'Entscheide, wer ein internes und wer ein externes Speichermedium braucht (S. 40 Nr. 9).'},
      w1:{station:'check', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.5', prompt:'Vergleiche Speicherorte und gib Timo einen klaren Speicher-Tipp.'},
      z1:{station:'zusatz', type:'zusatz', parts:['check','text'], max:0, title:'Zusatz ⭐ Janas USB-Stick (QR 38121-28)', prompt:'Sammle Gründe für Datenverlust und sichere Backup-Regeln.'}
    },
    pages:[
      {id:'m1_info', n:'i', short:'Intern, Extern & Cloud', group:'1. Speichermedien', info:true,
        title:'Wo bleiben meine Daten nach dem Ausschalten?',
        intro:'Timo wird mit seinem Erdkunde-Referat nicht an einem Nachmittag fertig (Buch S. 34). Er muss es speichern!',
        terms:[
          {w:'Speichermedium', t:'Gerät oder Datenträger, auf dem Dateien dauerhaft vor dem Verlorengehen gesichert werden.'},
          {w:'intern', t:'Fest im Computer eingebaut (z. B. interne Festplatte oder Speicherchip).'},
          {w:'extern', t:'Mobil und zum Anschließen an verschiedene Geräte (z. B. USB-Stick, externe Festplatte, SD-Karte).'},
          {w:'Cloud', t:'Speicher im Internet („Wolke“). Dateien liegen auf einem entfernten Server.'},
          {w:'Server', t:'Ein besonders leistungsstarker Netzwerkcomputer mit viel Speicherplatz.'},
          {w:'Backup', t:'Eine Sicherheitskopie wichtiger Dateien an einem zweiten Speicherort.'}
        ],
        cards:[
          {i:'🗄️', t:'Interne Speicher', d:'Fest im Computer verbaut – schneller Zugriff und kann nicht so leicht verlegt werden.'},
          {i:'🔌', t:'Externe Speichermedien', d:'Klein, tragbar, einfach mitzunehmen (USB-Stick, externe Festplatte, Speicherkarte, DVD).'},
          {i:'☁️', t:'Cloud-Speicher', d:'Über das Internet auf jedem beliebigen Gerät abrufbar – braucht aber eine Internetverbindung.'}
        ],
        merke:{title:'Merke (Buch S. 35)', sentences:[
          'Speichermedien sichern Dateien vor dem Verlorengehen. Man unterscheidet interne und externe Speichermedien.',
          'Dateien in einer Cloud liegen auf einem Server im Internet und können von verschiedenen Geräten abgerufen werden.'
        ]}
      },
      {id:'m1_sort', n:1, short:'5 Medien benennen (QR)', group:'1. Speichermedien', task:'m1', part:'sort', qr:'38121-26',
        title:'Aufgabe 1: Die 5 Speichermedien zuordnen (QR 38121-26)',
        intro:'Im Buch auf S. 34 (A1b) sind 5 Speichermedien abgebildet. Ordne jedes Gerät richtig ein!',
        prompt:'Unterscheide fest verbaute (interne) und anschlussfähige (externe) Speichermedien.',
        buckets:[
          {id:'int', icon:'🖥️', label:'Internes Speichermedium (im Gerät verbaut)'},
          {id:'ext', icon:'🎒', label:'Externes Speichermedium (mobil / anschließbar)'}
        ],
        cards:[
          {id:'m5', icon:'🗄️', text:'⑤ Interne Festplatte (im PC-Gehäuse verschraubt)', b:'int'},
          {id:'m1', icon:'💳', text:'① Speicherkarte / Speicherchip (z. B. Kamera)', b:'ext'},
          {id:'m2', icon:'🔑', text:'② USB-Stick', b:'ext'},
          {id:'m3', icon:'⬛', text:'③ Externe Festplatte (mit USB-Kabel)', b:'ext'},
          {id:'m4', icon:'💿', text:'④ CD / DVD / Blu-Ray', b:'ext'}
        ],
        tips:[
          'Nur eines der 5 Bilder aus S. 34 A1b ist fest im Computer eingebaut (Nr. 5: interne Festplatte).',
          'USB-Stick, SD-Speicherkarte, externe Festplatte und CD/DVD kann man mitnehmen oder einstecken.'
        ]
      },
      {id:'c1_sort', n:2, short:'Speicher vs. Cloud', group:'2. Cloud-Speicher', task:'c1', part:'sort',
        title:'Aufgabe 2: Speichermedien vs. Cloud (Buch S. 35 A2)',
        intro:'Ordne alle 8 Textbausteine aus Buch S. 35 der passenden Spalte zu!',
        prompt:'Was spricht für eigene Speichermedien, was für die Cloud – und wo liegen jeweils Nachteile?',
        buckets:[
          {id:'sm_pro', icon:'💾', label:'Speichermedium: Vorteil'},
          {id:'sm_con', icon:'⚠️', label:'Speichermedium: Nachteil'},
          {id:'cl_pro', icon:'☁️', label:'Cloud: Vorteil'},
          {id:'cl_con', icon:'🌐', label:'Cloud: Nachteil'}
        ],
        cards:[
          {id:'t1', text:'Daten immer auch offline verfügbar', b:'sm_pro'},
          {id:'t2', text:'Daten sind geschützt, falls das Gerät gut gesichert ist (Passwort etc.)', b:'sm_pro'},
          {id:'t3', text:'Großer Speicherplatz erforderlich (v. a. bei Videos, Musik, Bildern)', b:'sm_con'},
          {id:'t4', text:'Gefahr des Datenverlusts (wenn Speicher oder Gerät defekt oder verloren)', b:'sm_con'},
          {id:'t5', text:'Sehr sicher gegen Datenverlust, weil Onlineanbieter professionell sichern', b:'cl_pro'},
          {id:'t6', text:'Hohe Speicherkapazität bei Onlineanbietern', b:'cl_pro'},
          {id:'t7', text:'Keine Kontrolle, wo die Daten liegen und wer genau Zugriff darauf hat', b:'cl_con'},
          {id:'t8', text:'Internet muss immer verfügbar sein', b:'cl_con'}
        ],
        tips:[
          'Offline-Verfügbarkeit ist ein Vorteil eigener Speichermedien; Internet-Zwang und fehlende Kontrolle über den Server-Standort sind Nachteile der Cloud.'
        ]
      },
      {id:'t1_steps', n:3, short:'Timos Dateien retten (QR)', group:'3. Dateien bewusst ablegen', task:'t1', part:'steps', qr:'38121-27',
        title:'Aufgabe 3: Timos Referat ordentlich speichern (QR 38121-27)',
        intro:'Timo findet sein Handout und seine Bilder im Chaos nicht mehr (Buch S. 35 Aufgabe 1, QR 38121-27).',
        prompt:'Benenne die hinterlegte Bild- und Textdatei sinnvoll und lege sie gezielt ab!',
        simKey:'saveas'
      },
      {id:'f1_mc1', n:4, short:'Fabian (Buch S. 40)', group:'3. Dateien bewusst ablegen', task:'f1', part:'mc1',
        title:'Aufgabe 4a: Was passt zu Fabian? (Buch S. 40 Nr. 9)',
        intro:'Fabian sagt: „Ich möchte am Computer schnell auf meine gespeicherten Dateien zugreifen. Außerdem soll mein Speichermedium nicht verloren gehen können.“',
        prompt:'Welches Speichermedium passt zu Fabian?',
        q:'Entscheide für Fabian:',
        options:[
          'Internes Speichermedium (z. B. eingebaute Festplatte / SSD)',
          'Externes Speichermedium (z. B. USB-Stick in der Hosentasche)'
        ],
        correct:0,
        good:'Richtig! Eine interne Festplatte geht nicht verloren und ist sehr schnell.',
        bad:['','Ein USB-Stick kann leicht verloren gehen!']
      },
      {id:'f1_mc2', n:5, short:'Sina (Buch S. 40)', group:'3. Dateien bewusst ablegen', task:'f1', part:'mc2',
        title:'Aufgabe 4b: Was passt zu Sina? (Buch S. 40 Nr. 9)',
        intro:'Sina sagt: „Mir ist es wichtig, dass ich Dateien bei Bedarf überall mit hinnehmen kann. Wenn ich mehr Speicherplatz benötige, dann nehme ich ein weiteres Speichermedium.“',
        prompt:'Welches Speichermedium passt zu Sina?',
        q:'Entscheide für Sina:',
        options:[
          'Externes Speichermedium (z. B. USB-Stick oder externe Festplatte)',
          'Internes Speichermedium (fest im Computer eingebaut)'
        ],
        correct:0,
        good:'Genau! Externe Speichermedien kann Sina einfach einstecken und erweitern.',
        bad:['','Ein internes Speichermedium lässt sich nicht einfach mitnehmen.']
      },
      {id:'w1_sort', n:6, short:'Check: Speicherorte', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.5: Welcher Speicherort passt?',
        intro:'Ordne die 6 Beispiele dem passenden Speicherort zu.',
        prompt:'Intern, Extern oder Cloud?',
        buckets:[
          {id:'i', icon:'🗄️', label:'Intern'},
          {id:'e', icon:'🔌', label:'Extern'},
          {id:'c', icon:'☁️', label:'Cloud'}
        ],
        cards:[
          {id:'s1', text:'Betriebssystem auf der fest verbauten Festplatte', b:'i'},
          {id:'s2', text:'Eingebauter Speicherchip im Smartphone', b:'i'},
          {id:'s3', text:'Referat auf dem USB-Stick für den Schul-PC', b:'e'},
          {id:'s4', text:'Kamera-Fotos auf der SD-Speicherkarte', b:'e'},
          {id:'s5', text:'Schul-Aufgaben auf einem Server im Internet abrufen', b:'c'},
          {id:'s6', text:'Gemeinsam an einer Online-Präsentation arbeiten', b:'c'}
        ],
        tips:['Alles, was über das Internet auf einem fremden Server liegt, gehört in die Cloud.']
      },
      {id:'w1_self', n:7, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.5?',
        intro:'Schätze dich selbst ein.',
        items:[
          {k:'med', label:'Ich kann interne, externe Speichermedien und die Cloud unterscheiden.'},
          {k:'save', label:'Ich weiß, wie ich Dateien sinnvoll benenne und an einem festen Ort speichere.'}
        ]
      },
      {id:'w1_text', n:8, short:'Check: Tipp für Timo', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Wie nimmt Timo sein Referat sicher mit in die Schule?',
        intro:'Denke an die Einstiegsfrage von S. 34: Timo arbeitet zu Hause weiter und will das Referat in der Schule zeigen.',
        prompt:'Nenne zwei Möglichkeiten (z. B. USB-Stick oder Cloud) und erkläre kurz, warum ein Backup zusätzlich schlau ist.',
        min:14,
        starters:[
          'Timo kann sein Referat entweder auf … oder in der … speichern.',
          'Zusätzlich sollte er eine Sicherheitskopie anlegen, weil …'
        ]
      },
      {id:'z1_check', n:'⭐', short:'Janas USB-Stick (QR)', group:'Für Schnelle', task:'z1', part:'check', zusatz:true, qr:'38121-28',
        title:'Zusatz ⭐ Datenverlust vermeiden (Buch S. 41 Nr. 11 · QR 38121-28)',
        intro:'Jana erhält am Schul-PC die Meldung: „Datenträger beschädigt und nicht lesbar.“ Mike fragt: „Hoffentlich hast du deine Dateien nochmals gesichert!“',
        prompt:'Kreuze genau die 4 richtigen Verhaltenstipps gegen Datenverlust an!',
        opts:[
          {t:'Wichtige Dateien regelmäßig als Backup an einem zweiten Ort sichern (z. B. PC + Cloud oder zweiter Stick).', ok:true},
          {t:'Den USB-Stick vor dem Abziehen immer sauber am System abmelden („Hardware sicher entfernen“).', ok:true},
          {t:'Den Stick vor Stößen, Feuchtigkeit und Hitze schützen.', ok:true},
          {t:'Den Stick einfach immer mitten beim Speichern herausziehen.', ok:false},
          {t:'Wichtige Referate grundsätzlich nur an einer einzigen Stelle speichern.', ok:false},
          {t:'Eindeutige Dateinamen verwenden, damit man aktuelle Versionen nicht aus Versehen löscht.', ok:true}
        ],
        tips:['Es gibt genau 4 gute Tipps (die anderen 2 riskieren Datenverlust!).']
      },
      {id:'z1_text', n:'⭐', short:'Backup-Regel schreiben', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Deine goldene Backup-Regel (QR 38121-28)',
        intro:'Im Buch (QR 38121-28) sammelt eure Klasse Tipps gegen Datenverlust.',
        prompt:'Formuliere einen kurzen Merk-Tipp für Jana und Mike!',
        min:10,
        starters:['Meine wichtigste Regel gegen Datenverlust lautet: …']
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.6': {
    id:'1.6', route:4, shortTitle:'Der Dateimanager & Pfade',
    titel:'1.6 Der Dateimanager (Informatik, Klasse 5/6)',
    prefix:'PC16', qr:[], prereqKap0:'0.3',
    bridgeText:'✨ Vorwissen aus Mediatown (0.3 Explorer-Zentrale) an Bord! Damals hast du erste Ordner geöffnet. Jetzt lernst du Überordner, Unterordner, ganze Baumdiagramme und exakte Pfade!',
    startText:'Hilf Sophie, Ordnung wie in einem guten Ringbuch zu halten – mit Dateimanager, Ordnerstruktur und Pfaden.',
    tasks:{
      d1:{station:'manager', type:'pflicht', parts:['sort'], max:6, title:'Aufgabe 1: Bereiche im Dateimanager', prompt:'Ordne die 6 Elemente aus Buch S. 36 (Navigations-, Inhaltsbereich & Leisten) zu.'},
      p1:{station:'pfad', type:'pflicht', parts:['gap'], max:4, title:'Aufgabe 2: Der Pfad im Detail', prompt:'Zerlege den Pfad D:\\Informatik\\Referat\\Handzettel.txt richtig.'},
      o1:{station:'explorer', type:'pflicht', parts:['steps'], max:5, title:'Aufgabe 3: Dateimanager-Simulator', prompt:'Erstelle 4 Ordner, verschiebe sie in Informatik und lege Aufgabe1.txt ab (S. 37 A2).'},
      b1:{station:'baum', type:'pflicht', parts:['steps'], max:5, title:'Aufgabe 4: Rezept-Baumdiagramm', prompt:'Baue die komplette Rezept-Ordnerstruktur aus S. 37 Aufgabe 1 (inkl. Kopier-Trick!).'},
      w1:{station:'check', type:'pflicht', parts:['sort','self','text'], max:6, title:'Wissenscheck 1.6', prompt:'Prüfe Pfad-Bestandteile und erkläre den Unterschied zwischen Navigations- und Inhaltsbereich.'},
      z1:{station:'zusatz', type:'zusatz', parts:['sort','text'], max:0, title:'Zusatz ⭐ Sinas & Emres Foto-Pfade', prompt:'Ordne Sinas Foto-Pfade (Buch S. 41 Nr. 14) und plane Emres Ordnerstruktur.'}
    },
    pages:[
      {id:'d1_info', n:'i', short:'Aufbau des Dateimanagers', group:'1. Der Dateimanager', info:true,
        title:'Mit dem Dateimanager zu mehr Ordnung (Buch S. 36)',
        intro:'Sophie findet im Collegeblock kein Blatt mehr. Ein Dateimanager (Dateiexplorer) funktioniert wie beschriftete Hefter!',
        terms:[
          {w:'Dateimanager', t:'Programm des Betriebssystems zum Verwalten von Laufwerken, Ordnern und Dateien (auch Dateiexplorer).'},
          {w:'Verzeichnis', t:'Ein anderes Fachwort für Ordner.'},
          {w:'Navigationsbereich', t:'Linke Spalte im Dateimanager – zeigt den Überblick über Laufwerke und Ordnerbaum.'},
          {w:'Inhaltsbereich', t:'Großer rechter Bereich – zeigt alle Ordner und Dateien im gerade gewählten Ordner.'},
          {w:'Über- & Unterordner', t:'Liegt ein Ordner in einem anderen Ordner, ist der äußere der Überordner und der innere der Unterordner.'},
          {w:'Pfad', t:'Beschreibt den genauen Weg zu einem Ordner oder einer Datei, z. B. D:\\Informatik\\Referat\\Handzettel.txt.'}
        ],
        cards:[
          {i:'🌲', t:'Links: Navigationsbereich', d:'Schnellzugriff, Laufwerke (z. B. C:, Tina (D:)) und Ordnerhierarchie zum Springen.'},
          {i:'📂', t:'Rechts: Inhaltsbereich', d:'Hier siehst du den Inhalt des offenen Ordners (Name, Änderungsdatum, Typ) und legst per Rechtsklick neue Ordner an.'},
          {i:'🧭', t:'Oben: Menü-, Adress- & Suchleiste', d:'Mit „Zurück“, Adressleiste (Pfad) und Suchfeld findest du Dateien blitzschnell.'}
        ]
      },
      {id:'d1_sort', n:1, short:'Bereiche unterscheiden', group:'1. Der Dateimanager', task:'d1', part:'sort',
        title:'Aufgabe 1: Navigationsbereich, Inhaltsbereich & Leisten',
        intro:'Schau dir die Grafik auf Buch S. 36 genau an (A1).',
        prompt:'Wohin gehören diese 6 Elemente im Dateimanager?',
        buckets:[
          {id:'nav', icon:'🌲', label:'Navigationsbereich (links)'},
          {id:'inh', icon:'📂', label:'Inhaltsbereich (rechts)'},
          {id:'top', icon:'🧭', label:'Obere Leiste (Kopf)'}
        ],
        cards:[
          {id:'c1', text:'Laufwerke wie „Lokaler Datenträger (C:)“ & „Tina (D:)“', b:'nav'},
          {id:'c2', text:'Schnellzugriff auf Desktop, Dokumente, Downloads', b:'nav'},
          {id:'c3', text:'Die einzelnen Dateien im Ordner (z. B. Handzettel.txt, Referat.odp)', b:'inh'},
          {id:'c4', text:'Rechtsklick-Fläche zum Anlegen neuer Ordner im offenen Verzeichnis', b:'inh'},
          {id:'c5', text:'Adressleiste mit dem aktuellen Ordnerweg', b:'top'},
          {id:'c6', text:'Zurück-Pfeil & Suchfeld „Referat durchsuchen“', b:'top'}
        ],
        tips:['Links navigierst du durch Laufwerke; rechts siehst du den genauen Ordnerinhalt; oben stehen Adress- und Suchleiste.']
      },
      {id:'p1_gap', n:2, short:'Der Pfad zerlegt', group:'2. Der Pfad', task:'p1', part:'gap',
        title:'Aufgabe 2: Den Pfad genau lesen (Buch S. 37)',
        intro:'Betrachte den Pfad: <code>D:\\Informatik\\Referat\\Handzettel.txt</code>',
        prompt:'Ordne die 4 Teile des Pfades den richtigen Fachbegriffen zu.',
        segments:[
          '1. ', {gap:'D:'}, ' ist der Speicherort (Laufwerk D).', '\n',
          '2. ', {gap:'Informatik'}, ' ist der Überordner.', '\n',
          '3. ', {gap:'Referat'}, ' ist der Unterordner.', '\n',
          '4. ', {gap:'Handzettel.txt'}, ' ist die gespeicherte Datei.'
        ],
        bank:['D:','Informatik','Referat','Handzettel.txt','C:','Arbeitsblätter'],
        tips:['Lies den Pfad einfach von links nach rechts: Laufwerk → Überordner → Unterordner → Datei.'],
        merke:{title:'Merke (Buch S. 37)', sentences:[
          'Der Dateimanager besteht aus dem Navigationsbereich und dem Inhaltsbereich.',
          'Der Pfad beschreibt den Weg zu einem Ordner oder einer Datei. Ordner können neu erstellt, umbenannt, verschoben oder gelöscht werden.'
        ]}
      },
      {id:'o1_steps', n:3, short:'Dateimanager-Simulator', group:'3. Ordner anlegen & verwalten', task:'o1', part:'steps',
        title:'Aufgabe 3: Erkunde den Dateimanager (Buch S. 37 A2)',
        intro:'Baue exakt die Struktur aus Buch S. 37 A2 nach und lies am Ende den vollständigen Pfad ab!',
        prompt:'Führe die 5 Schritte im Dateimanager-Simulator nacheinander aus.',
        simKey:'explorer'
      },
      {id:'b1_steps', n:4, short:'Baumdiagramm bauen', group:'3. Ordner anlegen & verwalten', task:'b1', part:'steps',
        title:'Aufgabe 4: Baumdiagramm „Rezept“ erstellen (Buch S. 37 Nr. 1)',
        intro:'Ordnerstrukturen lassen sich als Baumdiagramm darstellen – und mit „Kopieren“ sparst du viel Zeit!',
        prompt:'Erstelle die Rezept-Ordnerstruktur (Pizza, Nudeln, Salat mit jeweils „mit Fleisch“ und „vegetarisch“).',
        simKey:'tree'
      },
      {id:'w1_sort', n:5, short:'Check: Pfade lesen', group:'4. Wissenscheck', task:'w1', part:'sort',
        title:'Wissenscheck 1.6: Pfad-Teile zuordnen',
        intro:'Nimm den Pfad: <code>C:\\Schule\\Klasse5\\Informatik\\Projekt.odp</code>',
        prompt:'Ordne jedes Stück aus dem Pfad seiner richtigen Rolle zu.',
        buckets:[
          {id:'lw', icon:'💿', label:'Laufwerk / Speicherort'},
          {id:'uo', icon:'📁', label:'Ordner / Unterordner'},
          {id:'dt', icon:'📄', label:'Datei (mit Endung)'}
        ],
        cards:[
          {id:'x1', text:'C:', b:'lw'},
          {id:'x2', text:'D:', b:'lw'},
          {id:'x3', text:'Schule (Überordner)', b:'uo'},
          {id:'x4', text:'Informatik (Unterordner)', b:'uo'},
          {id:'x5', text:'Projekt.odp', b:'dt'},
          {id:'x6', text:'Aufgabe1.txt', b:'dt'}
        ],
        tips:['Laufwerke haben einen Buchstaben mit Doppelpunkt (C:, D:). Dateien enden auf einen Punkt + Dateiendung (.odp, .txt).']
      },
      {id:'w1_self', n:6, short:'Check: Wie sicher?', group:'4. Wissenscheck', task:'w1', part:'self',
        title:'Wie sicher fühlst du dich bei 1.6?',
        intro:'Schätze dich selbst ein.',
        items:[
          {k:'areas', label:'Ich kann Navigationsbereich und Inhaltsbereich im Dateimanager unterscheiden.'},
          {k:'path', label:'Ich kann einen Dateipfad lesen und eine eigene Ordnerstruktur anlegen.'}
        ]
      },
      {id:'w1_text', n:7, short:'Check: Ordner erklären', group:'4. Wissenscheck', task:'w1', part:'text',
        title:'Wissenscheck: Warum hilft eine Ordnerstruktur? (S. 36/37)',
        intro:'Erkläre Sophie in deinen eigenen Worten:',
        prompt:'1. Worin unterscheiden sich Navigationsbereich und Inhaltsbereich? 2. Warum verschiebt man „Grundlagen“ in „Informatik“?',
        min:16,
        starters:[
          'Der Navigationsbereich links zeigt …, während der Inhaltsbereich rechts …',
          'Es ist sinnvoll, „Grundlagen“ in „Informatik“ zu verschieben, weil …'
        ]
      },
      {id:'z1_sort', n:'⭐', short:'Sinas Foto-Pfade', group:'Für Schnelle', task:'z1', part:'sort', zusatz:true,
        title:'Zusatz ⭐ Sinas Foto-Ordner (Buch S. 41 Nr. 14)',
        intro:'Sina hat ihre Fotos unter <code>C:\\Fotos\\Urlaub\\Nordsee</code>, <code>Allgäu</code> und <code>C:\\Fotos\\Feiern\\Geburtstag_Oma</code>, <code>Klassenparty</code> geordnet.',
        prompt:'Ordne Sinas Pfad-Bestandteile in die richtige Ebene der Ordnerstruktur ein!',
        buckets:[
          {id:'root', icon:'🏠', label:'Hauptordner'},
          {id:'sub1', icon:'📁', label:'Unterordner Ebene 1'},
          {id:'sub2', icon:'📸', label:'Unterordner Ebene 2 (Themen)'}
        ],
        cards:[
          {id:'s1', text:'Fotos', b:'root'},
          {id:'s2', text:'Urlaub', b:'sub1'},
          {id:'s3', text:'Feiern', b:'sub1'},
          {id:'s4', text:'Nordsee', b:'sub2'},
          {id:'s5', text:'Allgäu', b:'sub2'},
          {id:'s6', text:'Geburtstag_Oma & Klassenparty', b:'sub2'}
        ],
        tips:['Lies von links nach rechts: C: → Fotos → Urlaub/Feiern → jeweiliger Ort/Anlass.']
      },
      {id:'z1_text', n:'⭐', short:'Emres Foto-Struktur', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Emres 1000 Fotos ordnen (Buch S. 41 Nr. 13)',
        intro:'Emre hat Urlaubsfotos (2022, 2023), Geburtstage (Emre, Papa) und Lieblingsrezepte (Pizza, Köfte).',
        prompt:'Schreibe 2 vollständige Beispiel-Pfade für Emre auf und begründe, warum auch künftige Fotos (z. B. Urlaub 2027) leicht hineinpassen!',
        min:14,
        starters:[
          'Ein guter Pfad für Emres Urlaubsfoto wäre: D:\\Fotos\\Urlaub\\…',
          'Künftige Fotos passen leicht hinein, weil …'
        ]
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  },

  '1.7': {
    id:'1.7', route:4, shortTitle:'Alles im Blick & Teste dich',
    titel:'1.7 Alles im Blick & Kapitel-1-Test (Informatik, Klasse 5/6)',
    prefix:'PC17', qr:['38121-29','38121-30'], prereqKap0:'0.6',
    bridgeText:'Du hast bereits alle Stationen von Mediatown gesehen und eroberst nun den System-Gipfel von Systemia! Damit wird dein Wissens-Boot zum voll ausgebauten Flaggschiff!',
    startText:'Hier wiederholst du alle Begriffe aus Kapitel 1, prüfst Zugriffsrechte im Schulnetzwerk und machst den Abschlusstest (QR 38121-29 & 38121-30).',
    tasks:{
      n1:{station:'netzwerk', type:'pflicht', parts:['sort'], max:6, title:'Aufgabe 1: Schulnetzwerk & Rechte', prompt:'Entscheide anhand von Buch S. 41 Nr. 12, wer auf welchen Netzwerk-Ordner zugreifen darf.'},
      b1:{station:'begriffsnetz', type:'pflicht', parts:['sort'], max:10, title:'Aufgabe 2: Begriffsnetz (QR 38121-29)', prompt:'Ordne die 10 zentralen Fachbegriffe aus dem Begriffsnetz (S. 43) den 5 Themenfeldern zu.'},
      d1:{station:'diagnose', type:'pflicht', parts:['self'], max:0, title:'Aufgabe 3: Diagnosebogen (QR 38121-30)', prompt:'Schätze alle 7 Lernziele von Kapitel 1 (Buch S. 25) selbst ein.'},
      t1:{station:'test', type:'pflicht', parts:['quiz','gap'], max:6, title:'Aufgabe 4: Kapitel-1-Abschlusstest (QR 38121-30)', prompt:'Löse die abschließende Quiz-Frage und den großen Kapitel-1-Lückentext.'},
      z1:{station:'zusatz', type:'zusatz', parts:['text'], max:0, title:'Zusatz ⭐ Kapitäns-Logbuch', prompt:'Beschreibe, was dein Wissens-Boot jetzt nach Insel 1 und Insel 2 alles beherrscht.'}
    },
    pages:[
      {id:'u1_info', n:'i', short:'1.8 Alles im Blick', group:'1. Zusammenfassung', info:true,
        title:'Alles im Blick – die 5 Säulen von Kapitel 1 (Buch S. 42)',
        intro:'Schau dir vor dem großen Check noch einmal alle 5 Themen auf einen Blick an!',
        terms:[
          {w:'EVA-Prinzip', t:'Eingabe → Verarbeitung → Ausgabe (Grundprinzip jedes Computers).'},
          {w:'Hard- & Software', t:'Anfassbare Bauteile + Programme/Apps (verbunden durch das Betriebssystem).'},
          {w:'Passwortsicherheit', t:'Mind. 10 Zeichen, gemischte Zeichenarten, Satz-Trick – keine persönlichen Daten.'},
          {w:'Speichermedien & Cloud', t:'Interne Festplatte, mobile externe Medien (USB/SD) oder Cloud-Server im Internet.'},
          {w:'Dateimanager & Pfad', t:'Navigations- & Inhaltsbereich, Ordnerstruktur und genauer Pfad (z. B. D:\\Info\\Text.txt).'}
        ],
        cards:[
          {i:'⚡', t:'1.1 EVA-Prinzip', d:'Eingabe – Verarbeitung – Ausgabe steuert Hund Oskar, Toaster und Computer.'},
          {i:'🔧', t:'1.2–1.3 Hardware & Software', d:'9 Bauteile im Gehäuse + Programme & Betriebssystem bilden das Informatiksystem.'},
          {i:'🔐', t:'1.4 Benutzerkonten', d:'Mit Satz-Trick und App-Präfix entstehen sichere und leicht merkbare Passwörter.'},
          {i:'☁️', t:'1.5 Speichermedien', d:'Intern, extern oder Cloud – und immer Backups gegen Datenverlust!'},
          {i:'🗂️', t:'1.6 Dateimanager', d:'Klare Über-/Unterordner und Pfade halten jede Datei auffindbar.'}
        ]
      },
      {id:'n1_sort', n:1, short:'Schulnetzwerk (S. 41)', group:'2. Netzwerk & Begriffe', task:'n1', part:'sort',
        title:'Aufgabe 1: Wer darf auf welchen Schul-Ordner? (Buch S. 41 Nr. 12)',
        intro:'In der ABC-Schule gibt es im Netzwerk die Ordner <b>Ayla</b>, <b>Klasse 5a</b> und <b>Schülerinnen und Schüler der ABC-Schule</b>.',
        prompt:'Ordne nach der Grafik auf Buch S. 41 zu: Wer hat Zugriff (✓) und wer ist gesperrt (✗)?',
        buckets:[
          {id:'ok', icon:'✅', label:'Zugriff erlaubt (✓)'},
          {id:'no', icon:'🚫', label:'Kein Zugriff (✗)'}
        ],
        cards:[
          {id:'n1', text:'Ayla (5a, ABC-Schule) → Ordner „Ayla, ABC-Schule“', b:'ok'},
          {id:'n2', text:'Ayla (5a, ABC-Schule) → Ordner „Klasse 5a, ABC-Schule“', b:'ok'},
          {id:'n3', text:'Fabian (5a, ABC-Schule) → Ordner „Ayla, ABC-Schule“', b:'no'},
          {id:'n4', text:'Fabian (5a, ABC-Schule) → Ordner „Klasse 5a, ABC-Schule“', b:'ok'},
          {id:'n5', text:'Lisa (7c, ABC-Schule) → Ordner „Schülerinnen & Schüler ABC-Schule“', b:'ok'},
          {id:'n6', text:'Klasse 5b der DEF-Schule → Ordner der ABC-Schule', b:'no'}
        ],
        tips:[
          'Grüne Haken auf Buch S. 41: Jede Person darf in ihren eigenen Ordner, in ihren Klassen-Ordner und in den allgemeinen Schul-Ordner – aber NIEMALS in fremde Privat-Ordner oder fremde Schulen!'
        ]
      },
      {id:'b1_sort', n:2, short:'Begriffsnetz (QR 38121-29)', group:'2. Netzwerk & Begriffe', task:'b1', part:'sort', qr:'38121-29',
        title:'Aufgabe 2: Test zu den Fachbegriffen (Buch S. 43 · QR 38121-29)',
        intro:'Auf Buch S. 43 siehst du das große Begriffsnetz von Kapitel 1. Ordne die 10 Fachbegriffe richtig zu!',
        prompt:'Welcher Begriff gehört zu welchem Thema rund um Informatiksysteme?',
        buckets:[
          {id:'eva', icon:'⚡', label:'EVA-Prinzip'},
          {id:'sys', icon:'🖥️', label:'Hard- & Software'},
          {id:'sec', icon:'🔐', label:'Benutzerkonto'},
          {id:'mem', icon:'☁️', label:'Speichermedien'},
          {id:'mgr', icon:'🗂️', label:'Dateimanager'}
        ],
        cards:[
          {id:'b1', text:'Eingabe & Verarbeitung', b:'eva'},
          {id:'b2', text:'Ausgabe', b:'eva'},
          {id:'b3', text:'Hardware (z. B. Festplatte)', b:'sys'},
          {id:'b4', text:'Software & Betriebssystem', b:'sys'},
          {id:'b5', text:'Passwortsicherheit', b:'sec'},
          {id:'b6', text:'Benutzername & Zugangsschutz', b:'sec'},
          {id:'b7', text:'USB-Stick & Speicherkarte', b:'mem'},
          {id:'b8', text:'Cloud (Internet-Server)', b:'mem'},
          {id:'b9', text:'Ordnerstruktur', b:'mgr'},
          {id:'b10', text:'Pfad (z. B. D:\\Info\\…)', b:'mgr'}
        ],
        tips:['Schau im Zweifel auf das Begriffsnetz auf Buch S. 43 – alle 10 Begriffe stehen genau so dort!']
      },
      {id:'d1_self', n:3, short:'Diagnosebogen (QR 38121-30)', group:'3. Diagnose & Test', task:'d1', part:'self', qr:'38121-30',
        title:'Aufgabe 3: Dein Diagnosebogen zu Kapitel 1 (Buch S. 25 & 43)',
        intro:'„Am Ende dieses Kapitels hast du gelernt, …“ – schätze alle 7 Lernziele ehrlich ein!',
        items:[
          {k:'z1', label:'1. Das Grundprinzip der elektronischen Datenverarbeitung (EVA) erkennen und beschreiben.'},
          {k:'z2', label:'2. Die wichtigsten Computerbauteile erkennen und benennen.'},
          {k:'z3', label:'3. Informatiksysteme sowie ihre Hardware und Software unterscheiden.'},
          {k:'z4', label:'4. Die Auswahl eines Informatiksystems begründen und es zielgerichtet einsetzen.'},
          {k:'z5', label:'5. Passwörter beurteilen und sichere Passwörter erstellen.'},
          {k:'z6', label:'6. Verschiedene Speichermedien (intern, extern, Cloud) unterscheiden.'},
          {k:'z7', label:'7. Im Dateimanager Ordner erstellen, verändern und Dateien sinnvoll verwalten.'}
        ]
      },
      {id:'t1_quiz', n:4, short:'Test Teil 1 (QR 38121-30)', group:'3. Diagnose & Test', task:'t1', part:'quiz', qr:'38121-30',
        title:'Aufgabe 4a: Kapitel-1-Test – Fehlerdiagnose (QR 38121-30)',
        intro:'Kombiniere dein Wissen aus allen Stationen!',
        prompt:'Welche Aussage trifft komplett zu?',
        q:'Lina möchte zu Hause an ihrem Referat arbeiten, es im Bus noch einmal durchlesen und es am nächsten Tag in der Schule ohne eigene Kabel präsentieren. Was kombiniert EVA, Hardware, Passwort, Speicher und Pfad am besten?',
        options:[
          'Sie speichert „Referat_Klima.odp“ in einem geschützten Cloud-Ordner (starkes Satz-Trick-Passwort) und legt zusätzlich ein Backup auf einem USB-Stick ab.',
          'Sie druckt nur eine leere Datei aus und nimmt ein loses Netzteil mit.',
          'Sie nutzt als Cloud-Passwort „Lina2014“ und speichert alles unsortiert auf dem Desktop.'
        ],
        correct:0,
        good:'Perfekt gelöst! Cloud + Backup + starkes Passwort + klarer Dateiname = Profi-Lösung.',
        bad:['','Ein Netzteil ohne PC hilft beim Präsentieren nicht!','„Lina2014“ ist viel zu unsicher und unsortierte Dateien führen zum Chaos.']
      },
      {id:'t1_gap', n:5, short:'Test Teil 2 (QR 38121-30)', group:'3. Diagnose & Test', task:'t1', part:'gap', qr:'38121-30',
        title:'Aufgabe 4b: Der große Kapitel-1-Lückentext',
        intro:'Ergänze die 5 fehlenden Schlüsselbegriffe quer durch das ganze Kapitel!',
        prompt:'Wähle für jede Lücke das passende Fachwort.',
        segments:[
          'Jedes Informatiksystem arbeitet nach dem ', {gap:'EVA-Prinzip'}, '.', '\n',
          'Die anfassbaren Bauteile heißen ', {gap:'Hardware'}, ', das wichtigste Programm ist das ', {gap:'Betriebssystem'}, '.', '\n',
          'Persönliche Daten schützt man mit einem starken ', {gap:'Passwort'}, ', und über den ', {gap:'Pfad'}, ' findet man jede Datei sofort wieder.'
        ],
        bank:['EVA-Prinzip','Hardware','Betriebssystem','Passwort','Pfad','Bildschirm','Cloud'],
        tips:['Lies jeden Satz einzeln: Grundprinzip → Bauteile → Chef-Programm → Schutz → Datei-Weg.'],
        merke:{title:'Kapitel 1 gemeistert!', sentences:[
          'Du verstehst jetzt, wie Computer innen arbeiten, wie Systeme vernetzt sind und wie du Daten sicher speicherst und ordnest.'
        ]}
      },
      {id:'z1_text', n:'⭐', short:'Kapitäns-Logbuch', group:'Für Schnelle', task:'z1', part:'text', zusatz:true,
        title:'Zusatz ⭐ Dein Kapitäns-Logbuch für Mediatown & Systemia',
        intro:'Dein Wissens-Schiff hat zwei ganze Inseln erkundet! Was kannst du jetzt schon alles am Computer?',
        prompt:'Schreibe 3 Sätze darüber, was dir in Kapitel 1 am meisten Spaß gemacht hat und wofür du dein neues Wissen im Alltag nutzt.',
        min:14,
        starters:[
          'Auf der Insel Systemia hat mir besonders gefallen, …',
          'Ab jetzt achte ich bei Passwörtern / Ordnern darauf, dass …'
        ]
      },
      {id:'ende', n:'✓', short:'Abgeben', group:'Zum Schluss'}
    ]
  }
};

/* ================= Interaktive Simulatoren für stepsTask ================= */
const SIMULATORS = {
  eva: function(){
    const d = {emit:function(){}, hlKeys:[]};
    const root = h('div', {style:'background:linear-gradient(135deg,#eef4fa,#e2f6f0);border:2px solid #b9cde2;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:16px'});
    const flow = h('div', {style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px'});
    function node(part, icon, title, sub){
      const b = h('button', {type:'button', 'data-part':part, style:'background:#fff;border:2px solid #9eb7d2;border-radius:14px;padding:16px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 3px 0 #ccd8e3;text-align:center'},
        h('span', {style:'font-size:36px;line-height:1.1'}, icon),
        h('b', {style:'font-size:17px;color:#15303f'}, title),
        h('span', {style:'font-size:13px;color:#4c6675'}, sub));
      b.addEventListener('click', function(){ d.hlKeys = []; applyHl(); d.emit({type:'click', part:part}, d); });
      return b;
    }
    flow.append(
      node('E', '📥', '1. Eingabe (E)', 'Tastatur, Maus, Scanner, Karte'),
      node('V', '⚙️', '2. Verarbeitung (V)', 'Rechner / Prozessor wandelt um'),
      node('A', '📤', '3. Ausgabe (A)', 'Monitor, Drucker, Geld/Beleg')
    );
    root.append(flow);
    function applyHl(){
      root.querySelectorAll('.hl').forEach(function(x){ x.classList.remove('hl'); });
      root.querySelectorAll('[data-part]').forEach(function(x){ if (d.hlKeys.indexOf(x.dataset.part) >= 0) x.classList.add('hl'); });
    }
    d.hl = function(keys){ d.hlKeys = [].concat(keys || []); applyHl(); };
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    return d;
  },
  evaSteps: [
    {short:'Eingabe: Text tippen (Tastatur)', text:'Situation 1 (Buch S. 27): Du gibst einen Text über die <b>Tastatur</b> ein. Welcher EVA-Schritt ist das?',
      test:function(ev){ return ev.part === 'E' ? true : 'Fast! Mit der Tastatur gibst du Daten IN den Computer.'; },
      hl:function(){ return ['E']; }, tips:['Über die Tastatur kommen Zeichen von außen in den PC.'], solve:function(){}},
    {short:'Verarbeitung: Mausklick umwandeln', text:'Situation 2 (Buch S. 27): Der Computer rechnet im Inneren und wandelt einen <b>Mausklick in eine Aktion</b> um. Welcher Schritt?',
      test:function(ev){ return ev.part === 'V' ? true : 'Das passiert unsichtbar im Rechner – das ist Verarbeitung!'; },
      hl:function(){ return ['V']; }, tips:['Alles, was der Rechner innen umwandelt, ist Schritt 2.'], solve:function(){}},
    {short:'Ausgabe: Internetseite anzeigen', text:'Situation 3 (Buch S. 27): Die geöffnete Internetseite wird auf dem <b>Monitor</b> sichtbar. Welcher Schritt?',
      test:function(ev){ return ev.part === 'A' ? true : 'Hier wird das Ergebnis sichtbar gemacht – Ausgabe!'; },
      hl:function(){ return ['A']; }, tips:['Sichtbar machen auf dem Monitor = Schritt 3.'], solve:function(){}},
    {short:'Eingabe: Bild in den Scanner legen', text:'Situation 4 (Buch S. 27 Nr. 1a): Du legst ein Foto in den <b>Scanner</b> und drückst „Scannen“. Welcher EVA-Schritt startet?',
      test:function(ev){ return ev.part === 'E' ? true : 'Das Bild geht über den Scanner IN den Computer hinein!'; },
      hl:function(){ return ['E']; }, tips:['Der Scanner liest das Bild ein → Eingabe.'], solve:function(){}},
    {short:'Ausgabe: Geld & Beleg am Automaten', text:'Situation 5 (Buch S. 27 Nr. 1b): Am Geldautomaten erscheinen die <b>Geldscheine im Ausgabefach</b>. Welcher Schritt?',
      test:function(ev){ return ev.part === 'A' ? true : 'Das Ergebnis (Geld) kommt für dich heraus → Ausgabe!'; },
      hl:function(){ return ['A']; }, tips:['Was aus dem Automaten herauskommt, ist Ausgabe.'], solve:function(){}}
  ],

  pccase: function(){
    const d = {emit:function(){}, hlKeys:[], unplugged:false, grounded:false, open:false, closed:false};
    const root = h('div', {style:'background:linear-gradient(180deg,#eef4fa,#e2ecf7);border:2px solid #b9cde2;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px'});
    const bar = h('div', {style:'display:flex;flex-wrap:wrap;gap:10px'});
    const grid = h('div', {style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px'});
    function btn(part, icon, label, target){
      const b = h('button', {type:'button', 'data-part':part, style:'background:#fff;border:2px solid #9eb7d2;border-radius:12px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:5px;box-shadow:0 3px 0 #ccd8e3;font-size:14px'},
        h('span', {style:'font-size:30px;line-height:1.1'}, icon),
        h('b', {style:'color:#15303f'}, label));
      b.addEventListener('click', function(){ d.hlKeys = []; applyHl(); d.emit({type:'click', part:part, btn:b}, d); });
      target.append(b);
      return b;
    }
    btn('plug', '🔌', '1. Stecker ziehen', bar);
    btn('heater', '🌡️', '2. Heizung (Erdung)', bar);
    btn('sidewall', '🪛', '3. Seitenwand öffnen', bar);
    btn('closecase', '📦', '7. Gehäuse schließen', bar);

    btn('psu', '⚡', 'Netzteil', grid);
    btn('cpu', '🧠', 'Prozessor + Lüfter', grid);
    btn('ram', '🟩', 'Arbeitsspeicher', grid);
    btn('hdd', '💾', 'Festplatte', grid);
    root.append(bar, h('div', {style:'font-size:13px;font-weight:600;color:#4c6675'}, 'Bauteile im PC-Gehäuse:'), grid);
    function applyHl(){
      root.querySelectorAll('.hl').forEach(function(x){ x.classList.remove('hl'); });
      root.querySelectorAll('[data-part]').forEach(function(x){ if (d.hlKeys.indexOf(x.dataset.part) >= 0) x.classList.add('hl'); });
    }
    d.hl = function(keys){ d.hlKeys = [].concat(keys || []); applyHl(); };
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    return d;
  },
  pccaseSteps: [
    {short:'Stecker ziehen (Sicherheit!)', text:'Schritt 1 (Buch S. 28): Bevor irgendetwas berührt wird – ziehe zuerst den <b>Stecker</b>!',
      test:function(ev, sim){ if (ev.part === 'plug'){ sim.unplugged = true; return true; } return 'Stopp! Erst den Stromstecker ziehen (lebenswichtig!).'; },
      hl:function(){ return ['plug']; }, tips:['Klicke oben links auf „1. Stecker ziehen“.'], solve:function(sim){ sim.unplugged = true; }},
    {short:'An der Heizung erden', text:'Schritt 2: Berühre kurz ein geerdetes Metallteil (die <b>Heizung</b>), um statische Aufladung abzuleiten.',
      test:function(ev, sim){ if (ev.part === 'heater'){ sim.grounded = true; return true; } return 'Erst erden, sonst kann ein Funke die Bauteile zerstören!'; },
      hl:function(){ return ['heater']; }, tips:['Klicke auf „2. Heizung (Erdung)“.'], solve:function(sim){ sim.grounded = true; }},
    {short:'Seitenwand abschrauben', text:'Schritt 3: Entferne jetzt vorsichtig die <b>Seitenwand</b> des Gehäuses.',
      test:function(ev, sim){ if (ev.part === 'sidewall'){ sim.open = true; return true; } return 'Öffne jetzt zuerst die Seitenwand.'; },
      hl:function(){ return ['sidewall']; }, tips:['Klicke auf „3. Seitenwand öffnen“.'], solve:function(sim){ sim.open = true; }},
    {short:'Netzteil für Stromzufuhr finden', text:'Schritt 4: Finde im Inneren das Bauteil, das alle Teile mit Strom versorgt (<b>Netzteil</b>).',
      test:function(ev){ return ev.part === 'psu' ? true : 'Schau im unteren Bereich nach dem Netzteil (Strom-Symbol).'; },
      hl:function(){ return ['psu']; }, tips:['Klicke auf die Karte „Netzteil“.'], solve:function(){}},
    {short:'Prozessor & Lüfter finden', text:'Schritt 5: Finde das Rechen-Gehirn samt Kühlung auf dem Motherboard (<b>Prozessor + Lüfter</b>).',
      test:function(ev){ return ev.part === 'cpu' ? true : 'Suche das Gehirn mit dem Lüfter!'; },
      hl:function(){ return ['cpu']; }, tips:['Klicke auf „Prozessor + Lüfter“.'], solve:function(){}},
    {short:'Festplatte (Dauerspeicher) finden', text:'Schritt 6: Finde das Bauteil, das meist extra verschraubt ist und Dateien dauerhaft speichert (<b>Festplatte</b>).',
      test:function(ev){ return ev.part === 'hdd' ? true : 'Das ist nicht der Dauerspeicher – suche die Festplatte.'; },
      hl:function(){ return ['hdd']; }, tips:['Klicke auf „Festplatte“.'], solve:function(){}},
    {short:'Gehäuse sicher schließen', text:'Schritt 7 (Buch S. 29): Alles sitzt wieder fest, kein Werkzeug liegt mehr drin – schließe jetzt das <b>Gehäuse</b>!',
      test:function(ev, sim){ if (ev.part === 'closecase'){ sim.closed = true; return true; } return 'Klicke auf „7. Gehäuse schließen“, bevor der Strom zurückkommt.'; },
      hl:function(){ return ['closecase']; }, tips:['Klicke oben rechts auf „7. Gehäuse schließen“.'], solve:function(sim){ sim.closed = true; }}
  ],

  advisor: function(){
    const d = {emit:function(){}, hlKeys:[]};
    const root = h('div', {style:'background:linear-gradient(135deg,#eef4fa,#f4f8fc);border:2px solid #b9cde2;border-radius:16px;padding:18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px'});
    [['pc','🖥️','Desktop-PC','Großer Bildschirm, fest am Tisch'],
     ['laptop','💻','Laptop / Notebook','Tastatur + Akku für unterwegs'],
     ['tablet','📲','Tablet','Großer Touch-Screen, leicht'],
     ['phone','📱','Smartphone','Kamera, Musik, passt in die Tasche'],
     ['watch','⌚','Wearable / Smartwatch','Schritte & Puls am Handgelenk']
    ].forEach(function(it){
      const b = h('button', {type:'button', 'data-part':it[0], style:'background:#fff;border:2px solid #9eb7d2;border-radius:14px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 3px 0 #ccd8e3;text-align:center'},
        h('span', {style:'font-size:34px;line-height:1.1'}, it[1]),
        h('b', {style:'font-size:15px;color:#15303f'}, it[2]),
        h('span', {style:'font-size:12.5px;color:#4c6675'}, it[3]));
      b.addEventListener('click', function(){ d.hlKeys = []; applyHl(); d.emit({type:'click', part:it[0]}, d); });
      root.append(b);
    });
    function applyHl(){
      root.querySelectorAll('.hl').forEach(function(x){ x.classList.remove('hl'); });
      root.querySelectorAll('[data-part]').forEach(function(x){ if (d.hlKeys.indexOf(x.dataset.part) >= 0) x.classList.add('hl'); });
    }
    d.hl = function(keys){ d.hlKeys = [].concat(keys || []); applyHl(); };
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    return d;
  },
  advisorSteps: [
    {short:'Emre im Zug → Laptop', text:'<b>Emre (Buch S. 31):</b> „Längere Zugfahrten nutze ich gerne, um meine vielen E-Mails zu beantworten.“ Welches Gerät empfiehlst du?',
      test:function(ev){ return ev.part === 'laptop' ? true : 'Im Zug braucht Emre ein mobiles Gerät mit bequemer Tastatur für viele E-Mails!'; },
      hl:function(){ return ['laptop']; }, tips:['Mit einem Laptop kann man auch im Zug schnell viel tippen.'], solve:function(){}},
    {short:'Lisa unterwegs → Smartphone', text:'<b>Lisa (Buch S. 31):</b> „Ich möchte unterwegs Fotos und Videos aufnehmen – am besten auch Musik hören.“ Welches Gerät?',
      test:function(ev){ return ev.part === 'phone' ? true : 'Welche kleine Kamera + Musikplayer passt in jede Hosentasche?'; },
      hl:function(){ return ['phone']; }, tips:['Klicke auf das Smartphone!'], solve:function(){}},
    {short:'Pia beim Sport → Wearable', text:'<b>Pia (Buch S. 31):</b> „Mein Hobby ist Sport. Ich suche eine Möglichkeit, meine Schritte zu zählen und meinen Puls zu messen.“',
      test:function(ev){ return ev.part === 'watch' ? true : 'Beim Sport misst man den Puls direkt am Handgelenk!'; },
      hl:function(){ return ['watch']; }, tips:['Ein Wearable (Smartwatch) trägt man beim Sport am Arm.'], solve:function(){}},
    {short:'Laras Geburtstags-Wunsch → Laptop oder Tablet', text:'<b>Lara (Buch S. 30):</b> „Mir ist wichtig, dass ich mein digitales Gerät möglichst überall mitnehmen kann – bald halte ich auch ein Referat.“ Klicke ein tragbares Arbeitsgerät an (Laptop oder Tablet)!',
      test:function(ev){ return (ev.part === 'laptop' || ev.part === 'tablet') ? true : 'Ein fester PC bleibt am Schreibtisch; für Schule & Referat ist Laptop oder Tablet ideal.'; },
      hl:function(){ return ['laptop']; }, tips:['Wähle Laptop/Notebook oder Tablet.'], solve:function(){}}
  ],

  pwforge: function(){
    const d = {emit:function(){}, hlKeys:[]};
    const root = h('div', {style:'background:linear-gradient(135deg,#eef4fa,#f4f8fc);border:2px solid #b9cde2;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px'});
    const inp = h('input', {type:'text', placeholder:'Passwort hier eintippen …', autocomplete:'off', style:'min-height:48px;border:2px solid #9eb7d2;border-radius:12px;padding:10px 14px;font-size:18px;font-family:ui-monospace,Consolas,monospace;background:#fff'});
    const meter = h('div', {style:'display:flex;flex-wrap:wrap;gap:8px;font-size:13.5px'});
    const checkBtn = h('button', {type:'button', class:'btn small', style:'align-self:flex-start'}, 'Passwort prüfen →');
    function stats(val){
      return {
        len: val.length >= 10,
        up: /[A-ZÄÖÜ]/.test(val),
        low: /[a-zäöüß]/.test(val),
        num: /[0-9]/.test(val),
        sym: /[^A-Za-zÄÖÜäöüß0-9\s]/.test(val)
      };
    }
    function drawMeter(){
      const st = stats(inp.value);
      meter.innerHTML = '';
      [['≥ 10 Zeichen', st.len],['Großbuchstaben', st.up],['Kleinbuchstaben', st.low],['Ziffern', st.num],['Sonderzeichen', st.sym]].forEach(function(it){
        meter.append(h('span', {style:`padding:4px 10px;border-radius:99px;font-weight:600;border:1.5px solid ${it[1] ? '#1f7d4a' : '#c8d7e1'};background:${it[1] ? '#d9f0e2' : '#fff'};color:${it[1] ? '#176139' : '#4c6675'}`}, (it[1] ? '✓ ' : '○ ') + it[0]));
      });
    }
    inp.addEventListener('input', drawMeter);
    checkBtn.addEventListener('click', function(){ d.emit({type:'pw', value:inp.value.trim(), stats:stats(inp.value.trim()), clear:function(){ inp.value=''; drawMeter(); }}, d); });
    drawMeter();
    root.append(inp, meter, checkBtn);
    d.hl = function(){};
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    d.setVal = function(v){ inp.value = v; drawMeter(); };
    return d;
  },
  pwforgeSteps: [
    {short:'Satz-Trick: Max beim Fußball', text:'<b>Schritt 1 (Buch S. 33 Nr. 1b):</b> Bilde das Passwort aus Max’ Satz: <code>Max geht jeden Dienstag um 17:00 Uhr zum Fußballtraining!</code> (Tipp: <code>MgjDu17:00UzF!</code>)',
      test:function(ev){
        if (ev.value === 'MgjDu17:00UzF!'){ ev.clear(); return true; }
        return 'Vergleiche jeden Anfangsbuchstaben + „17:00“ + „!“ am Ende: MgjDu17:00UzF!';
      },
      tips:['M-g-j-D-u-17:00-U-z-F-!'], solve:function(sim){ sim.setVal('MgjDu17:00UzF!'); }},
    {short:'Satz-Trick: Eisdiele', text:'<b>Schritt 2 (Buch S. 33 Nr. 1b):</b> Jetzt Max’ zweiter Satz: <code>Bei der Eisdiele bestellt Max immer zwei Sorten: Erdbeere und Vanille!</code> → Beginnt mit <code>BdEbMizS:</code> …',
      test:function(ev){
        if (/^BdEbMizS:EuV!?$/i.test(ev.value) && ev.value.indexOf('BdEbMizS:EuV') === 0){ ev.clear(); return true; }
        return 'Schau genau: Bei(B) der(d) Eisdiele(E) bestellt(b) Max(M) immer(i) zwei(z) Sorten:(S:) Erdbeere(E) und(u) Vanille!(V!) → BdEbMizS:EuV!';
      },
      tips:['Lösungsmuster: BdEbMizS:EuV!'], solve:function(sim){ sim.setVal('BdEbMizS:EuV!'); }},
    {short:'Variieren für Instagram', text:'<b>Schritt 3 (Buch S. 33):</b> Variiere <code>MgjDu17:00UzF!</code> für die App <b>Instagram</b>, indem du die ersten drei Buchstaben der App davor setzt!',
      test:function(ev){
        if (ev.value === 'InsMgjDu17:00UzF!'){ ev.clear(); return true; }
        return 'Setze die ersten 3 Buchstaben von Instagram („Ins“) direkt vor MgjDu17:00UzF!';
      },
      tips:['Ins + MgjDu17:00UzF! = InsMgjDu17:00UzF!'], solve:function(sim){ sim.setVal('InsMgjDu17:00UzF!'); }},
    {short:'Eigenes starkes Passwort schmieden', text:'<b>Schritt 4:</b> Erfinde jetzt ein eigenes Passwort (keinen echten Geheimcode!), bei dem <b>alle 5 grünen Ampel-Häkchen</b> leuchten!',
      test:function(ev){
        var s = ev.stats;
        if (s.len && s.up && s.low && s.num && s.sym && !/123|qwert|asdf|hallo|max2009/i.test(ev.value)) return true;
        return 'Es müssen alle 5 grünen Häkchen leuchten (und keine einfache Folge wie 123 oder Hallo!).';
      },
      tips:['Denke dir einen kurzen Satz mit Uhrzeit & Ausrufezeichen aus, z. B. Jmi14:30U!'], solve:function(sim){ sim.setVal('Wia10:15U!#'); }}
  ],

  saveas: function(){
    const d = {emit:function(){}, hlKeys:[]};
    const root = h('div', {style:'background:linear-gradient(135deg,#eef7f4,#eef4fa);border:2px solid #9ecbc0;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px'});
    const bar = h('div', {style:'display:flex;flex-wrap:wrap;gap:8px;align-items:center'});
    const inp = h('input', {type:'text', placeholder:'Dateiname wählen oder eintippen …', style:'flex:1;min-width:210px;min-height:44px;border:2px solid #8cb7ad;border-radius:10px;padding:8px 12px;background:#fff;font-size:16px'});
    const sel = h('select', {style:'min-height:44px;border:2px solid #8cb7ad;border-radius:10px;padding:8px 12px;background:#fff;font-size:15px'},
      h('option', {value:''}, 'Speicherort wählen …'),
      h('option', {value:'Downloads'}, 'Downloads (Chaos!)'),
      h('option', {value:'Desktop'}, 'Desktop (unordentlich)'),
      h('option', {value:'Erdkunde/Referat'}, 'D:\\Schule\\Erdkunde\\Referat'));
    const saveBtn = h('button', {type:'button', class:'btn small'}, 'Speichern unter →');
    const chips = h('div', {class:'chips'});
    ['Bild1_neu.jpg','Erdkunde_Vulkane_Karte.jpg','Unbenannt.odt','Erdkunde_Vulkane_Handout.odt'].forEach(function(nm){
      chips.append(h('button', {type:'button', class:'chip', onclick:function(){ inp.value = nm; }}, nm));
    });
    saveBtn.addEventListener('click', function(){ d.emit({name:inp.value.trim(), folder:sel.value}, d); });
    bar.append(inp, sel, saveBtn);
    root.append(h('span', {style:'font-size:13.5px;color:#4c6675'}, 'Klick-Vorschläge (oder selbst tippen):'), chips, bar);
    d.hl = function(){};
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    d.preset = function(nm, fl){ inp.value = nm; sel.value = fl; };
    return d;
  },
  saveasSteps: [
    {short:'Gutes Thema im Dateinamen erkennen', text:'Schritt 1 (QR 38121-27): Timo hat die Bilddatei geöffnet. Welcher der Vorschläge oben ist ein <b>sinnvoller Dateiname</b> für sein Vulkan-Bild? Klicke ihn an und drücke „Speichern unter“ (im Ordner <code>Erdkunde/Referat</code>).',
      test:function(ev){
        if (ev.name === 'Erdkunde_Vulkane_Karte.jpg' && ev.folder === 'Erdkunde/Referat') return true;
        return 'Wähle den klaren Bildnamen „Erdkunde_Vulkane_Karte.jpg“ und den Ordner „D:\\Schule\\Erdkunde\\Referat“!';
      },
      tips:['„Bild1_neu.jpg“ sagt nicht, was drauf ist. „Erdkunde_Vulkane_Karte.jpg“ schon!'], solve:function(sim){ sim.preset('Erdkunde_Vulkane_Karte.jpg', 'Erdkunde/Referat'); }},
    {short:'Sinnvollen Namen für Textdatei wählen', text:'Schritt 2: Jetzt ist die Textdatei dran (QR 38121-27). Wähle den sinnvollen Namen für das Handout und denselben Ordner!',
      test:function(ev){
        if (ev.name === 'Erdkunde_Vulkane_Handout.odt' && ev.folder === 'Erdkunde/Referat') return true;
        return '„Unbenannt.odt“ findet Timo nie wieder! Nimm „Erdkunde_Vulkane_Handout.odt“ in „Erdkunde/Referat“.';
      },
      tips:['Wähle „Erdkunde_Vulkane_Handout.odt“ und „D:\\Schule\\Erdkunde\\Referat“.'], solve:function(sim){ sim.preset('Erdkunde_Vulkane_Handout.odt', 'Erdkunde/Referat'); }},
    {short:'Downloads vermeiden', text:'Schritt 3: Warum legen wir die Dateien nicht einfach in „Downloads“ ab? Wähle eine eigene gute Variante mit <code>Erdkunde_</code> und Ordner <code>Erdkunde/Referat</code> für Timos Präsentation (<code>.odp</code>)!',
      test:function(ev){
        if (/^Erdkunde_[A-Za-zÄÖÜäöüß0-9_-]+\.odp$/i.test(ev.name) && ev.folder === 'Erdkunde/Referat') return true;
        return 'Tippe z. B. „Erdkunde_Vulkane_Praesentation.odp“ ein und speichere in „D:\\Schule\\Erdkunde\\Referat“.';
      },
      tips:['Dateiname z. B. Erdkunde_Vulkane_Praesentation.odp'], solve:function(sim){ sim.preset('Erdkunde_Vulkane_Praesentation.odp', 'Erdkunde/Referat'); }},
    {short:'Pfad-Check bestätigen', text:'Schritt 4: Bestätige noch einmal den Ablage-Ordner <code>Erdkunde/Referat</code> mit einem beliebigen sinnvollen Dateinamen ohne Sonderzeichen-Chaos!',
      test:function(ev){
        if (ev.name.length >= 6 && ev.name.indexOf(' ') < 0 && ev.folder === 'Erdkunde/Referat') return true;
        return 'Gib einen sauberen Namen ohne Leerzeichen ein (z. B. Quellen.txt) und wähle „D:\\Schule\\Erdkunde\\Referat“.';
      },
      tips:['Keine Leerzeichen verwenden, z. B. Erdkunde_Quellen.txt.'], solve:function(sim){ sim.preset('Erdkunde_Quellen.txt', 'Erdkunde/Referat'); }}
  ],

  explorer: function(){
    const d = {emit:function(){}, hlKeys:[], folders:[], moved:false, fileSaved:false};
    const root = h('div', {style:'background:#fff;border:2px solid #9eb7d2;border-radius:16px;overflow:hidden;box-shadow:0 4px 0 #ccd8e3'});
    const topBar = h('div', {style:'background:#eef4fa;border-bottom:1.5px solid #ccd8e3;padding:10px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap'});
    const addr = h('code', {style:'flex:1;background:#fff;border:1.5px solid #b9cde2;border-radius:8px;padding:6px 10px;font-size:14px'}, 'D:\\');
    const body = h('div', {style:'display:grid;grid-template-columns:170px 1fr;min-height:200px'});
    const nav = h('div', {style:'background:#f6f9fc;border-right:1.5px solid #dce6ec;padding:12px;font-size:14px;display:flex;flex-direction:column;gap:6px'});
    const content = h('div', {style:'padding:14px;display:flex;flex-direction:column;gap:10px'});
    const actions = h('div', {style:'display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px;background:#f6f9fc;border-top:1.5px solid #dce6ec'});
    const mkBtn = h('button', {type:'button', class:'btn small'}, '+ Neuer Ordner');
    const mvBtn = h('button', {type:'button', class:'btn small ghost'}, '↳ In „Informatik“ verschieben');
    const svBtn = h('button', {type:'button', class:'btn small ghost'}, '📄 Aufgabe1.txt speichern');
    const cpBtn = h('button', {type:'button', class:'btn small ghost'}, '📋 Pfad ablesen');
    function draw(){
      nav.innerHTML = '';
      nav.append(h('b', {}, 'Navigationsbereich'), h('div', {}, '💻 Dieser PC'), h('div', {style:'padding-left:10px;font-weight:600;color:#1e3a5f'}, '💿 Laufwerk D:'));
      if (d.folders.indexOf('Informatik') >= 0){
        nav.append(h('div', {style:'padding-left:20px'}, '📁 Informatik'));
        if (d.moved){
          ['Grundlagen','Programmieren','Arbeitsblätter'].forEach(function(fn){
            nav.append(h('div', {style:'padding-left:32px;font-size:13px'}, '📁 ' + fn));
          });
        }
      }
      content.innerHTML = '';
      content.append(h('b', {style:'font-size:14px;color:#4c6675'}, 'Inhaltsbereich'));
      const list = h('div', {style:'display:flex;flex-wrap:wrap;gap:10px'});
      d.folders.forEach(function(fn){
        if (d.moved && fn !== 'Informatik') return;
        list.append(h('span', {style:'background:#fff8db;border:1.5px solid #e2c56b;border-radius:10px;padding:6px 12px;font-size:14px;font-weight:600'}, '📁 ' + fn));
      });
      if (d.moved && d.fileSaved){
        list.append(h('span', {style:'background:#d9f0e2;border:1.5px solid #93c5ab;border-radius:10px;padding:6px 12px;font-size:14px;font-weight:600'}, '📄 Informatik\\Arbeitsblätter\\Aufgabe1.txt'));
      }
      content.append(list);
      addr.textContent = d.fileSaved ? 'D:\\Informatik\\Arbeitsblätter\\Aufgabe1.txt' : d.moved ? 'D:\\Informatik\\Arbeitsblätter' : 'D:\\';
    }
    mkBtn.addEventListener('click', function(){
      const next = ['Informatik','Grundlagen','Programmieren','Arbeitsblätter'].find(function(x){ return d.folders.indexOf(x) < 0; });
      if (next) d.folders.push(next);
      draw();
      d.emit({type:'mkdir', count:d.folders.length}, d);
    });
    mvBtn.addEventListener('click', function(){ d.emit({type:'move'}, d); });
    svBtn.addEventListener('click', function(){ d.emit({type:'savefile'}, d); });
    cpBtn.addEventListener('click', function(){ d.emit({type:'readpath', path:addr.textContent}, d); });
    actions.append(mkBtn, mvBtn, svBtn, cpBtn);
    topBar.append(h('span', {style:'font-size:13px;font-weight:600'}, 'Adressleiste:'), addr);
    body.append(nav, content);
    root.append(topBar, body, actions);
    draw();
    d.draw = draw;
    d.hl = function(){};
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    return d;
  },
  explorerSteps: [
    {short:'4 Ordner im Inhaltsbereich anlegen', text:'Schritt 1 (S. 37 A2a): Klicke auf <b>+ Neuer Ordner</b>, bis alle 4 Ordner (Informatik, Grundlagen, Programmieren, Arbeitsblätter) sichtbar sind.',
      test:function(ev, sim){ return sim.folders.length >= 4 ? true : `Noch ${4 - sim.folders.length} Ordner anlegen – klicke weiter auf „+ Neuer Ordner“!`; },
      tips:['Klicke 4-mal auf „+ Neuer Ordner“.'], solve:function(sim){ sim.folders = ['Informatik','Grundlagen','Programmieren','Arbeitsblätter']; sim.draw(); }},
    {short:'3 Ordner in „Informatik“ verschieben', text:'Schritt 2 (S. 37 A2b): Verschiebe Grundlagen, Programmieren und Arbeitsblätter in den Überordner <b>Informatik</b>.',
      test:function(ev, sim){ if (ev.type === 'move'){ sim.moved = true; sim.draw(); return true; } return 'Klicke auf „↳ In Informatik verschieben“.'; },
      tips:['Klicke auf „↳ In Informatik verschieben“.'], solve:function(sim){ sim.moved = true; sim.draw(); }},
    {short:'Aufgabe1.txt in „Arbeitsblätter“ speichern', text:'Schritt 3 (S. 37 A2c): Speichere jetzt die neue Datei <b>Aufgabe1.txt</b> im Unterordner Arbeitsblätter!',
      test:function(ev, sim){ if (ev.type === 'savefile'){ sim.fileSaved = true; sim.draw(); return true; } return 'Klicke auf „📄 Aufgabe1.txt speichern“.'; },
      tips:['Klicke auf „📄 Aufgabe1.txt speichern“.'], solve:function(sim){ sim.fileSaved = true; sim.draw(); }},
    {short:'Adressleiste prüfen', text:'Schritt 4 (S. 37 A2d): Klicke auf <b>📋 Pfad ablesen</b>, um den genauen Pfad aus der Adressleiste zu übernehmen.',
      test:function(ev){ return ev.type === 'readpath' ? true : 'Klicke auf „📋 Pfad ablesen“.'; },
      tips:['Klicke auf den Button „📋 Pfad ablesen“.'], solve:function(){}},
    {short:'Pfad kontrollieren', text:'Schritt 5: Klicke noch einmal auf <b>📋 Pfad ablesen</b>, um zu bestätigen: Überordner ist Informatik, Unterordner ist Arbeitsblätter!',
      test:function(ev){ return ev.type === 'readpath' && ev.path === 'D:\\Informatik\\Arbeitsblätter\\Aufgabe1.txt' ? true : 'Klicke auf „📋 Pfad ablesen“.'; },
      tips:['Der vollständige Pfad lautet D:\\Informatik\\Arbeitsblätter\\Aufgabe1.txt.'], solve:function(){}}
  ],

  tree: function(){
    const d = {emit:function(){}, hlKeys:[], stage:0};
    const root = h('div', {style:'background:linear-gradient(135deg,#eef7f4,#eef4fa);border:2px solid #9ecbc0;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px'});
    const canvas = h('div', {style:'background:#fff;border:1.5px solid #ccd8e3;border-radius:12px;padding:14px;font-family:ui-monospace,Consolas,monospace;font-size:14px;line-height:1.7'});
    const btns = h('div', {style:'display:flex;flex-wrap:wrap;gap:8px'});
    function draw(){
      const lines = ['📁 Rezept'];
      if (d.stage >= 1) lines.push(' ├── 📁 Pizza', ' ├── 📁 Nudeln', ' └── 📁 Salat');
      if (d.stage >= 2) lines.splice(2, 0, ' │    ├── 📁 mit Fleisch', ' │    └── 📁 vegetarisch');
      if (d.stage >= 3){
        const ni = lines.indexOf(' ├── 📁 Nudeln');
        lines.splice(ni + 1, 0, ' │    ├── 📁 mit Fleisch', ' │    └── 📁 vegetarisch');
      }
      if (d.stage >= 4){
        lines.push('      ├── 📁 mit Fleisch', '      └── 📁 vegetarisch');
      }
      if (d.stage >= 5) lines.push('', '✓ Struktur komplett! Keine Test-Reste auf dem Schul-PC.');
      canvas.textContent = lines.join('\n');
    }
    [['s1','1. Pizza / Nudeln / Salat anlegen'],
     ['s2','2. Unterordner in „Pizza“ anlegen'],
     ['s3','3. Kopier-Trick: in „Nudeln“ einfügen'],
     ['s4','4. Kopier-Trick: in „Salat“ einfügen'],
     ['s5','5. Test-Ordner nach Übung aufräumen']
    ].forEach(function(it){
      const b = h('button', {type:'button', class:'btn small ghost'}, it[1]);
      b.addEventListener('click', function(){ d.emit({type:it[0]}, d); });
      btns.append(b);
    });
    draw();
    root.append(canvas, btns);
    d.draw = draw;
    d.hl = function(){};
    d.setEmit = function(fn){ d.emit = fn; };
    d.el = root;
    return d;
  },
  treeSteps: [
    {short:'Hauptkategorien anlegen', text:'Schritt 1 (Buch S. 37 Nr. 1): Lege unter <code>Rezept</code> die drei Ordner <b>Pizza</b>, <b>Nudeln</b> und <b>Salat</b> an.',
      test:function(ev, sim){ if (ev.type === 's1'){ sim.stage = 1; sim.draw(); return true; } return 'Starte mit Button 1!'; },
      tips:['Klicke auf „1. Pizza / Nudeln / Salat anlegen“.'], solve:function(sim){ sim.stage = 1; sim.draw(); }},
    {short:'Unterordner unter Pizza anlegen', text:'Schritt 2: Lege in <b>Pizza</b> einmal die beiden Unterordner <b>mit Fleisch</b> und <b>vegetarisch</b> an.',
      test:function(ev, sim){ if (ev.type === 's2'){ sim.stage = 2; sim.draw(); return true; } return 'Nutze jetzt Button 2.'; },
      tips:['Klicke auf „2. Unterordner in Pizza anlegen“.'], solve:function(sim){ sim.stage = 2; sim.draw(); }},
    {short:'Kopier-Trick für Nudeln', text:'Schritt 3 (Tipp aus Buch S. 37!): Statt alles neu zu tippen, kopiere die beiden Ordner einfach in <b>Nudeln</b>!',
      test:function(ev, sim){ if (ev.type === 's3'){ sim.stage = 3; sim.draw(); return true; } return 'Nutze den Kopier-Trick (Button 3).'; },
      tips:['Klicke auf „3. Kopier-Trick: in Nudeln einfügen“.'], solve:function(sim){ sim.stage = 3; sim.draw(); }},
    {short:'Kopier-Trick für Salat', text:'Schritt 4: Füge die kopierten Unterordner auch in <b>Salat</b> ein!',
      test:function(ev, sim){ if (ev.type === 's4'){ sim.stage = 4; sim.draw(); return true; } return 'Fehlt noch Salat (Button 4).'; },
      tips:['Klicke auf „4. Kopier-Trick: in Salat einfügen“.'], solve:function(sim){ sim.stage = 4; sim.draw(); }},
    {short:'Ordnung halten & Test-Ordner löschen', text:'Schritt 5 (Hinweis unten auf S. 37): Lösche nach der Übung unnötige Test-Ordner wieder, damit kein Chaos bleibt!',
      test:function(ev, sim){ if (ev.type === 's5'){ sim.stage = 5; sim.draw(); return true; } return 'Räume zum Schluss mit Button 5 auf!'; },
      tips:['Klicke auf „5. Test-Ordner nach Übung aufräumen“.'], solve:function(sim){ sim.stage = 5; sim.draw(); }}
  ]
};

/* ================= Gemeinsame Kapitel-1-Lernpfad-Laufzeit ================= */
const KAP1_CSS = `
:root{
  --bg:#edf3f7; --surface:#ffffff; --surface-2:#f4f8fb; --ink:#223746; --muted:#526674; --line:#ccd8e3;
  --accent:#1e3a5f; --accent-dark:#162d4c; --accent-ink:#ffffff; --accent-soft:#e6eef7;
  --merke:#fff2bc; --merke-line:#dfa919;
  --good:#047857; --good-soft:#ecfdf5; --bad:#c2392b; --bad-soft:#fde0dc; --warn:#92400e; --warn-soft:#fffbeb;
  --star:#c44d00; --star-soft:#fff2e6; --star-line:#f2b587;
  --f-display:"Fredoka","Lexend",system-ui,"Segoe UI",sans-serif;
  --f-body:"Lexend",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --r:18px; --r-lg:22px; --r-md:14px; --r-sm:10px;
  --m-in:150ms; --m-press:90ms; --ease:cubic-bezier(.2,.8,.2,1); --ease-enter:cubic-bezier(.22,1,.36,1);
  color-scheme:light;
}
body[data-route="4"]{
  --accent:#047857; --accent-dark:#065f46; --accent-soft:#d6f3e9;
}
*{box-sizing:border-box}
[hidden]{display:none!important}
html{scroll-padding-top:84px}
html,body{margin:0}
body{
  background:var(--bg);
  color:var(--ink);font-family:var(--f-body);font-size:18px;line-height:1.75;letter-spacing:.01em;font-size-adjust:from-font
}
button,input,textarea,select{font:inherit;color:inherit;touch-action:manipulation}
button{cursor:pointer}
a{color:inherit;text-decoration:none}
:where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline:3px solid var(--accent);outline-offset:3px}
h1,h2,h3{font-family:var(--f-display);font-weight:600;line-height:1.25;text-wrap:balance;font-size-adjust:from-font;margin:0}
p,li{text-wrap:pretty}
p{margin:0}
code{background:var(--accent-soft);color:var(--accent-dark);padding:2px 7px;border-radius:6px;font-size:15px;font-family:ui-monospace,Consolas,monospace}

.skip-link{position:fixed;top:-60px;left:16px;z-index:200;background:var(--ink);color:#fff;padding:10px 18px;border-radius:var(--r-sm);font-weight:600;font-size:15px}
.skip-link:focus{top:14px}

.top{position:sticky;top:0;z-index:20;background:var(--surface);border-bottom:1.5px solid var(--line);display:flex;align-items:center;gap:14px;padding:12px 22px;flex-wrap:wrap;box-shadow:0 2px 10px rgba(34,55,70,.05)}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.brand b{font-family:var(--f-display);font-size:26px;color:var(--accent);font-weight:600;flex:none}
.brand span{font-family:var(--f-display);font-size:17px;line-height:1.2;max-width:240px}
.progress{flex:1;min-width:170px;display:flex;flex-direction:column;gap:5px}
.progress-label{font-size:13px;line-height:1.25;color:var(--muted);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-variant-numeric:tabular-nums}
.bar{height:12px;background:var(--surface-2);border:1.5px solid var(--line);border-radius:99px;overflow:hidden}
.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),#047857);border-radius:99px;transition:width .5s var(--ease-enter)}
.stars-pill{display:inline-flex;align-items:center;gap:5px;background:#fff8db;border:1.5px solid #e2c56b;color:#785200;border-radius:99px;padding:5px 13px;font-size:14px;font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.who{font-size:15px;color:var(--muted);white-space:nowrap}
.who strong{color:var(--ink)}

.shell{display:grid;grid-template-columns:255px minmax(0,1fr);gap:34px;max-width:1200px;margin:0 auto;padding:32px 32px 100px}
.nav{position:sticky;top:92px;align-self:start;display:flex;flex-direction:column;gap:5px;max-height:calc(100vh - 110px);overflow-y:auto;padding-right:6px}
.nav-item{min-height:44px;display:flex;align-items:center;gap:11px;text-align:left;background:none;border:0;border-radius:12px;padding:9px 12px;font-size:15px;color:var(--ink);line-height:1.35;transition:background var(--m-in) var(--ease),transform var(--m-in) var(--ease)}
.nav-item:hover{background:var(--surface);transform:translateX(2px)}
.nav-item.active{background:var(--surface);box-shadow:inset 4px 0 0 var(--accent),0 3px 10px rgba(34,55,70,.08);font-weight:600;color:var(--accent)}
.nav-num{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:600;border:2px solid var(--line);background:var(--surface);color:var(--muted);font-variant-numeric:tabular-nums}
.nav-item[data-state=started] .nav-num{border-color:var(--accent);color:var(--accent)}
.nav-item[data-state=done] .nav-num{border-color:var(--good);background:var(--good);color:#fff}
.nav-item.zusatz .nav-num{border-style:dashed;border-color:var(--star-line);color:var(--star)}
.nav-item.zusatz[data-state=done] .nav-num{background:var(--star);border-color:var(--star);border-style:solid;color:#fff}
.nav-sep{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:14px 12px 4px;font-weight:600}
main{min-width:0;max-width:830px;display:flex;flex-direction:column;gap:26px;outline:none}

.st-head{display:flex;flex-direction:column;gap:10px}
.head-tags{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.eyebrow{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:600}
.qr-chip{display:inline-flex;align-items:center;gap:6px;background:var(--accent-soft);color:var(--accent-dark);border:1.5px solid var(--line);border-radius:8px;padding:3px 10px;font-family:var(--f-body);font-weight:600;font-variant-numeric:tabular-nums;font-size:13px;box-shadow:0 2px 0 var(--line)}
.bridge-banner{background:linear-gradient(95deg,#e6eef7,#d6f3e9);border:1.5px solid #b9cde2;border-radius:16px;padding:14px 18px;display:flex;align-items:center;gap:12px;font-size:15.5px;box-shadow:0 3px 10px rgba(30,58,95,.05)}
.st-head h2{font-size:32px}
.intro{max-width:60ch;color:#355061;font-size:18px;line-height:1.7}

.task{background:var(--surface);border:1.5px solid var(--line);border-radius:var(--r-lg);padding:28px 32px;display:flex;flex-direction:column;gap:22px;box-shadow:0 4px 16px rgba(30,58,95,.05)}
.task.zusatz{border:2px dashed var(--star-line);background:linear-gradient(180deg,#ffffff,#fffaf5)}
.task-head{display:flex;gap:14px;align-items:flex-start}
.tag{flex:none;font-size:13px;font-weight:600;background:var(--good-soft);color:var(--good);border-radius:8px;padding:4px 10px;margin-top:3px}
.tag.tag-star{background:var(--star-soft);color:var(--star)}
.prompt{flex:1;font-weight:500;max-width:58ch;font-size:18px;line-height:1.65}
.badge{flex:none;font-size:13px;border-radius:99px;padding:4px 12px;margin-top:3px;white-space:nowrap}
.badge[data-s=offen]{background:var(--surface-2);color:var(--muted)}
.badge[data-s=begonnen]{background:var(--accent-soft);color:var(--accent)}
.badge[data-s=erledigt]{background:var(--good-soft);color:var(--good)}

.row{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.btn{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;background:var(--accent);color:var(--accent-ink);border-radius:var(--r-md);padding:12px 22px;font-weight:600;font-size:17px;box-shadow:0 3px 0 var(--accent-dark),0 4px 12px rgba(30,58,95,.18);transition:filter var(--m-in) var(--ease),transform var(--m-press) var(--ease),box-shadow var(--m-press) var(--ease)}
.btn:hover:not(:disabled){filter:brightness(1.06);transform:translateY(-1px)}
.btn:active:not(:disabled){transform:translateY(2px) scale(.985);box-shadow:0 1px 0 var(--accent-dark)}
.btn:disabled{background:#a9b3cc;cursor:not-allowed;filter:none;box-shadow:none}
.btn.ghost{background:var(--surface);color:var(--accent);border:1.5px solid var(--accent);box-shadow:0 2px 0 var(--accent-soft)}
.btn.ghost:hover:not(:disabled){background:var(--accent-soft)}
.btn.ghost:active:not(:disabled){box-shadow:none}
.btn.small{min-height:44px;padding:9px 15px;font-size:15px;border-radius:var(--r-sm)}
.btn.big{font-size:18px;padding:14px 28px}
.msg{min-height:1.5em;font-weight:500;font-size:17px}
.msg.good{color:var(--good)} .msg.bad{color:var(--bad)} .msg.warn{color:var(--warn)}

.help{display:flex;flex-direction:column;gap:12px;align-items:flex-start}
.btn-help{min-height:44px;border:1.5px solid #e2c56b;background:#fff9e6;color:#6b4e00;border-radius:99px;padding:8px 18px;font-size:15px;font-weight:600;box-shadow:0 2px 0 #ead794}
.btn-help:hover{background:#fdeeb5;transform:translateY(-1px)}
.help.nudge .btn-help{animation:pulse 1.4s ease-in-out 4}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(226,197,107,0)}50%{box-shadow:0 0 0 8px rgba(226,197,107,.45)}}
.tip{background:#fffbea;border:1.5px solid #e2c56b;border-radius:10px;padding:14px 18px;font-size:16px;line-height:1.6;max-width:60ch}
.confirm{display:flex;flex-wrap:wrap;gap:12px;align-items:center;background:var(--bad-soft);border-radius:10px;padding:14px 18px;font-size:16px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.chip{min-height:44px;border:1.5px solid var(--line);background:var(--surface);border-radius:99px;padding:8px 16px;font-size:15px;box-shadow:0 2px 0 var(--line)}
.chip:hover{background:var(--accent-soft);border-color:var(--accent);transform:translateY(-1px)}

.pool{display:flex;flex-wrap:wrap;gap:12px;min-height:72px;padding:18px;border:2px dashed var(--line);border-radius:var(--r-md);background:var(--surface-2)}
.pool:empty::after{content:"Alle Karten sind verteilt. Klicke auf „Prüfen“.";color:var(--muted);font-size:15px;align-self:center}
.buckets{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px}
.bucket{border:2px solid var(--line);border-radius:var(--r-md);background:var(--surface);display:flex;flex-direction:column;min-height:160px;cursor:pointer;box-shadow:0 2px 8px rgba(30,58,95,.04)}
.sort.has-sel .bucket{border-color:var(--accent);background:var(--accent-soft)}
.bucket.over{border-color:var(--accent);background:var(--accent-soft)}
.bucket-head{display:flex;gap:8px;align-items:center;font-weight:600;font-size:16px;padding:12px 14px;border-bottom:1.5px solid var(--line)}
.b-icon{font-size:24px}
.bucket-body{display:flex;flex-direction:column;gap:10px;padding:12px;flex:1}
.card{min-height:44px;display:flex;gap:10px;align-items:center;text-align:left;border:1.5px solid var(--line);background:var(--surface);border-radius:12px;padding:12px 16px;font-size:16px;line-height:1.45;box-shadow:0 3px 0 var(--line)}
.card:hover:not(.locked){transform:translateY(-2px);border-color:var(--accent)}
.card.sel{border-color:var(--accent);background:var(--accent-soft);box-shadow:0 0 0 3px rgba(30,58,95,.22)}
.card.locked{border-color:var(--good);background:var(--good-soft);cursor:default;box-shadow:none}
.shake{animation:shake .45s;border-color:var(--bad)!important;background:var(--bad-soft)!important}
@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.pop{animation:pop .35s}
@keyframes pop{50%{transform:scale(1.04)}}
.hint-line{font-size:15px;color:var(--muted);line-height:1.55}

.gaptext{font-size:19px;line-height:2.5;max-width:58ch}
.gap{min-height:44px;display:inline-block;min-width:140px;border:0;border-bottom:3px solid var(--accent);background:var(--accent-soft);border-radius:8px 8px 0 0;padding:2px 12px;margin:0 4px;line-height:1.65;font-weight:600;text-align:center}
.gap.sel{background:#c8ddf1}
.gap.locked{border-color:var(--good);background:var(--good-soft);color:var(--good)}
.bank{display:flex;flex-wrap:wrap;gap:12px}
.word{min-height:44px;border:1.5px solid var(--line);background:var(--surface);border-radius:12px;padding:10px 18px;font-weight:600;font-size:17px;box-shadow:0 3px 0 var(--line)}
.word:hover:not(:disabled){border-color:var(--accent);background:var(--accent-soft);transform:translateY(-1px)}
.word:disabled{opacity:.35;cursor:default;box-shadow:none}
.merke{background:var(--merke);border-top:4px solid var(--merke-line);border-radius:6px 6px var(--r) var(--r);padding:20px 24px;position:relative;box-shadow:0 4px 14px rgba(216,174,40,.16)}
.merke .lbl{position:absolute;top:-14px;right:18px;background:var(--surface);border:1.5px solid var(--merke-line);color:#9a7400;font-weight:600;font-size:13px;letter-spacing:.08em;padding:2px 12px;border-radius:4px}
.merke-box{display:flex;flex-direction:column;gap:4px}
.merke-box strong{font-family:var(--f-display);font-size:18px}

.mc{display:flex;flex-direction:column;gap:14px}
.opt{min-height:48px;text-align:left;border:1.5px solid var(--line);background:var(--surface);border-radius:var(--r-md);padding:15px 18px;display:flex;gap:14px;align-items:center;font-size:17px;line-height:1.5;box-shadow:0 3px 0 var(--line)}
.opt:hover:not(:disabled){border-color:var(--accent);background:var(--accent-soft);transform:translateY(-1px)}
.opt .k{flex:none;width:32px;height:32px;border-radius:50%;background:var(--surface-2);border:1.5px solid var(--line);display:grid;place-items:center;font-size:14px;font-weight:600}
.opt.good{border-color:var(--good);background:var(--good-soft);box-shadow:none}
.opt.bad{border-color:var(--bad);background:var(--bad-soft);opacity:.78;box-shadow:none}
.opt:disabled{cursor:default}

.checklist{display:flex;flex-direction:column;gap:12px}
.check{min-height:48px;display:flex;gap:14px;align-items:flex-start;border:1.5px solid var(--line);border-radius:var(--r-md);padding:14px 18px;background:var(--surface);cursor:pointer;font-size:17px;line-height:1.5;box-shadow:0 2px 0 var(--line)}
.check:hover{border-color:var(--accent);transform:translateY(-1px)}
.check input{width:22px;height:22px;margin-top:3px;flex:none;accent-color:var(--accent)}
.check.good{border-color:var(--good);background:var(--good-soft);box-shadow:none}
.check.bad{border-color:var(--bad);background:var(--bad-soft);box-shadow:none}

.text-task{display:flex;flex-direction:column;gap:14px}
textarea{width:100%;border:1.5px solid var(--line);border-radius:var(--r-md);padding:16px 18px;font-size:18px;line-height:1.65;resize:vertical;background:var(--surface-2)}
textarea:focus{background:var(--surface);border-color:var(--accent);outline:none}
.count{font-size:15px;color:var(--muted);font-variant-numeric:tabular-nums}
.count.ok{color:var(--good);font-weight:600}

.info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.info-card{background:var(--surface);border:1.5px solid var(--line);border-radius:16px;padding:20px 22px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(30,58,95,.05)}
.info-card .i{font-size:34px;line-height:1.1}
.info-card b{font-family:var(--f-display);font-weight:600;font-size:20px}
.info-card span{font-size:16px;color:#355061;line-height:1.55}

.rate{display:flex;flex-direction:column;gap:18px}
.rate-row{display:flex;flex-direction:column;gap:10px;padding:16px 18px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--surface-2)}
.rate-row .opts{display:flex;gap:10px;flex-wrap:wrap}
.rate-row button{min-height:44px;border:1.5px solid var(--line);background:var(--surface);border-radius:99px;padding:8px 16px;font-size:15px;box-shadow:0 2px 0 var(--line)}
.rate-row button[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft);font-weight:600;box-shadow:none}

.sim-wrap{display:flex;flex-direction:column;gap:20px}
.steps-box{background:var(--surface-2);border:1.5px solid var(--line);border-radius:var(--r-md);padding:20px 22px;display:flex;flex-direction:column;gap:14px}
.steps-box .meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px;color:var(--muted);font-weight:500;font-variant-numeric:tabular-nums}
.dots{display:flex;gap:7px;align-items:center}
.dots i{width:13px;height:13px;border-radius:50%;background:var(--line)}
.dots i.d{background:var(--good)} .dots i.a{background:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.sl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.sl li{display:flex;gap:12px;align-items:flex-start;padding:8px 10px;border-radius:12px;border:2px solid transparent;color:var(--muted);font-size:16px}
.sl li .n{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:600;border:2px solid var(--line);background:var(--surface)}
.sl li .t{flex:1;line-height:1.55}
.sl li.active{background:var(--surface);border-color:var(--accent);color:var(--ink);font-size:18px;padding:14px 16px}
.sl li.active .n{border-color:var(--accent);color:var(--accent)}
.sl li.done .n{background:var(--good);border-color:var(--good);color:#fff}
.sl .later{font-size:15px;color:var(--muted);padding:4px 10px}
.hl{outline:3px solid #f2a900!important;outline-offset:2px;animation:hl 1s ease-in-out infinite}
@keyframes hl{50%{outline-color:#ffd96a;box-shadow:0 0 0 7px rgba(242,169,0,.4)}}

.glossary{background:var(--surface);border:1.5px solid var(--line);border-radius:14px;padding:14px 18px;display:flex;flex-direction:column;gap:10px}
.glossary-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.glossary-lbl{font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-right:4px}
.g-chip{min-height:44px;border:1.5px solid var(--line);background:var(--surface-2);color:var(--ink);border-radius:99px;padding:8px 14px;font-size:15px;font-weight:500}
.g-chip[aria-expanded=true]{border-color:var(--accent);background:var(--accent);color:#fff}
.g-pop{background:var(--accent-soft);border:1.5px solid var(--line);border-radius:10px;padding:12px 16px;font-size:16px;line-height:1.55}

.stamp-card{background:linear-gradient(135deg,#f4f8fc,#ecfbf6);border:1.5px solid #b9cde2;border-radius:16px;padding:20px 24px;display:flex;flex-direction:column;gap:12px}
.star-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.star-item{background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;gap:10px;align-items:center;font-size:15px}
.star-item.on{border-color:#e2c56b;background:#fffdf0;font-weight:600}
.result-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.result-list li{display:flex;gap:12px;align-items:center;padding:12px 16px;border-radius:12px;background:var(--surface-2);font-size:16px}
.result-list .mark{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:14px;flex:none;border:2px solid var(--line);color:var(--muted)}
.result-list li.done .mark{background:var(--good);border-color:var(--good);color:#fff}
.result-list li.star.done .mark{background:var(--star);border-color:var(--star)}
.big-num{font-family:var(--f-display);font-size:56px;color:var(--accent);line-height:1;font-variant-numeric:tabular-nums}
.save-ok{background:var(--good-soft);border-radius:14px;padding:18px 22px;font-size:17px}
.hvh-fb{background:var(--surface);border:1.5px solid var(--line);border-radius:var(--r-lg);padding:22px 24px;display:flex;flex-direction:column;gap:14px;box-shadow:0 4px 16px rgba(30,58,95,.05)}
.hvh-fb-head h3{font-size:21px;color:var(--accent)}
.hvh-fb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.hvh-part{border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;font-size:15px;line-height:1.5}
.hvh-part.strength{background:var(--good-soft);border:1.5px solid #b5dec6}
.hvh-part.step{background:var(--accent-soft);border:1.5px solid #b9cde2}
.hvh-part.mini{background:var(--warn-soft);border:1.5px solid #ecd496}
.hvh-part b{font-family:var(--f-display);font-size:16px}

.pager{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:6px}
.lottie-slot{width:48px;height:48px;flex:none;display:grid;place-items:center}
.lottie-slot.sm{width:28px;height:28px}
.lottie-slot svg{width:100%;height:100%;display:block}
.toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);background:var(--good);color:#fff;font-weight:600;padding:14px 24px;border-radius:99px;opacity:0;transition:opacity .3s,transform .3s;z-index:50;pointer-events:none;font-size:16px;display:inline-flex;align-items:center;gap:10px;box-shadow:0 6px 20px rgba(0,0,0,.18)}
.toast.show{opacity:1;transform:translateX(-50%)}
.confetti{position:fixed;top:-10px;width:10px;height:14px;border-radius:2px;z-index:49;pointer-events:none;animation:fall 1.6s ease-in forwards}
@keyframes fall{to{transform:translate(var(--dx),105vh) rotate(var(--rot));opacity:.6}}

.start{max-width:640px;margin:48px auto;background:var(--surface);border:1.5px solid var(--line);border-radius:var(--r-lg);padding:38px 40px;display:flex;flex-direction:column;gap:22px;box-shadow:0 6px 22px rgba(30,58,95,.07)}
.start-head{display:flex;align-items:center;gap:14px}
.start-head h1{flex:1;font-size:34px}
.start-head h1 small{display:block;font-size:18px;color:var(--accent);margin-bottom:4px}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.field{display:flex;flex-direction:column;gap:6px;font-weight:500}
.field input{min-height:48px;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;font-size:18px;background:var(--surface-2)}
.field:first-child{grid-column:1/-1;max-width:50%}

@media (max-width:860px){
  .shell{grid-template-columns:1fr;padding:20px 18px 70px;gap:22px}
  .nav{position:static;flex-direction:row;overflow-x:auto;gap:6px;max-height:none;padding-bottom:6px}
  .nav-item{flex:none}
  .nav-label,.nav-sep{display:none}
  .task{padding:22px 20px}
  .fields{grid-template-columns:1fr}
  .field:first-child{max-width:none}
}
@media (prefers-reduced-motion:reduce){
  .hl,.help.nudge .btn-help,.confetti,.shake,.pop{animation:none!important}
}
`;

function kap1Runtime(DEF, CTX){
'use strict';

const ENH = () => window.HVH_DIFF;
const RAT = () => window.HVH_RATING;
const CLS = () => window.HVH_CLASSES;
if (ENH()) ENH().injectStyles();

const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs, ...kids){
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})){
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()){
    if (c == null || c === false) continue;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return e;
}
const iso = (t = Date.now()) => new Date(t).toISOString();
const countWords = s => (String(s || '').match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

const HUB_KEY = 'pc00_hub_student_v2';
const HUB_FILE = 'index.html';
const QP = new URLSearchParams(window.__PC00_QS__ || location.search);
const IN_FRAME = window.parent !== window;

const LESSON = {
  id:DEF.id,
  shortTitle:DEF.shortTitle,
  titel:DEF.titel,
  prefix:DEF.prefix,
  startText:DEF.startText
};
const TASKS = DEF.tasks;
const PAGES = DEF.pages;
const PFLICHT = Object.keys(TASKS).filter(k => TASKS[k].type === 'pflicht');
const KEY = `pc${DEF.id.replace('.', '')}_lernpfad_v2`;
const ARCH = KEY + '_archiv';
let S = null;
let ladders = [];

function normState(st){
  if (!st || typeof st !== 'object') return st;
  st.tasks = st.tasks || {};
  st.stationSec = st.stationSec || {};
  st.idle = Array.isArray(st.idle) ? st.idle : [];
  st.exports = Array.isArray(st.exports) ? st.exports : [];
  st.infoSeen = st.infoSeen || {};
  st.activeSec = Number.isFinite(st.activeSec) ? st.activeSec : 0;
  st.tabLeaves = Number.isFinite(st.tabLeaves) ? st.tabLeaves : 0;
  st.awaySec = Number.isFinite(st.awaySec) ? st.awaySec : 0;
  st.current = st.current || PAGES[0].id;
  return st;
}
function hasTaskProg(st){ return !!(st && st.tasks && Object.keys(st.tasks).length > 0); }
function notifyHub(){
  if (!S || !S.student) return;
  try {
    if (IN_FRAME && window.parent && window.parent !== window){
      window.parent.postMessage({
        type:'pc00_sync', lessonId:LESSON.id, key:KEY,
        rawState:S, exportData:buildExport(S), stars:calcStars(S), summary:summary(S)
      }, '*');
    }
  } catch(e){}
}
function loadState(){ try { return normState(JSON.parse(localStorage.getItem(KEY))); } catch(e){ return null; } }
function saveHubStudent(st){ try { if (st && st.klasse && st.vorname && st.initial) localStorage.setItem(HUB_KEY, JSON.stringify(st)); } catch(e){} }
function hubStudent(){
  const k = (QP.get('klasse') || '').trim(), v = (QP.get('vorname') || '').trim(), i = (QP.get('initial') || '').trim().replace('.', '').toUpperCase();
  if (k && v && i) return {klasse:k, vorname:v, initial:i};
  try { const raw = JSON.parse(localStorage.getItem(HUB_KEY)); if (raw && raw.klasse && raw.vorname && raw.initial) return raw; } catch(e){}
  return null;
}
function saveState(){
  if (!S) return;
  normState(S);
  S.lastSavedAt = iso();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){}
  if (S.student) saveHubStudent(S.student);
  notifyHub();
}
function loadArchive(){ try { return JSON.parse(localStorage.getItem(ARCH)) || []; } catch(e){ return []; } }
function archive(st){ try { const a = loadArchive(); a.unshift(st); localStorage.setItem(ARCH, JSON.stringify(a.slice(0, 40))); } catch(e){} }
let saveTimer = null;
function saveSoon(){ clearTimeout(saveTimer); saveTimer = setTimeout(saveState, 600); }
function freshState(student){
  return {schema:LESSON.prefix.toLowerCase() + '-lernpfad-v2', student, startedAt:iso(), lastSavedAt:null, current:PAGES[0].id,
    activeSec:0, stationSec:{}, idle:[], tabLeaves:0, awaySec:0, exports:[], tasks:{}, infoSeen:{}};
}
function T(id){ return S.tasks[id] || (S.tasks[id] = {status:'offen', level:'standard', parts:{}, attempts:0, hints:0, help:{}, solutionCount:0, guessCount:0, firstAt:null, doneAt:null}); }
function P(id, key){ const t = T(id); return t.parts[key] || (t.parts[key] = {done:false}); }
function touch(id){ const t = T(id); if (t.status === 'offen'){ t.status = 'begonnen'; t.firstAt = iso(); refreshNav(); saveSoon(); } }

let lastProgress = Date.now(), lastInput = Date.now(), idleStart = null, awayStart = null, nudged = false;
function partDone(id, key, data){
  const p = P(id, key); const wasDone = p.done;
  const lv = (data && data.level) || p.selectedLevel || p.level || T(id).level || 'standard';
  Object.assign(p, data || {}, {done:true, level:lv, solvedLevel:lv, selectedLevel:lv});
  if (!p.doneAt) p.doneAt = iso();
  const t = T(id);
  t.level = lv;
  t.solvedLevel = lv;
  t.selectedLevel = lv;
  if (!t.firstAt) t.firstAt = iso();
  if (TASKS[id].parts.every(k => t.parts[k] && t.parts[k].done)){
    if (t.status !== 'erledigt'){ t.status = 'erledigt'; t.doneAt = iso(); celebrate(TASKS[id].type === 'zusatz' ? 'Zusatz geschafft! ⭐' : 'Geschafft! ✓'); }
  } else {
    t.status = 'begonnen';
    if (!wasDone) toast('Super! Weiter zur nächsten Seite ✓');
  }
  lastProgress = Date.now();
  saveState(); refreshNav();
}

function showFb(el, type, text, extra){
  if (ENH()){ ENH().showFeedback(el, type, text, extra); return; }
  if (!el) return;
  el.hidden = !text;
  el.className = 'msg ' + (type || '');
  el.textContent = text || '';
}
function isSolvedInLevel(p, level){
  return !!(p && p.done && (!p.solvedLevel || p.solvedLevel === level));
}

function onInput(){
  const n = Date.now();
  if (idleStart && S){ S.idle.push({start:iso(idleStart), minutes:+((n - idleStart) / 60000).toFixed(1), station:S.current}); saveSoon(); }
  idleStart = null; lastInput = n;
}
['mousemove','mousedown','keydown','wheel','touchstart','input'].forEach(ev => window.addEventListener(ev, onInput, {passive:true}));
document.addEventListener('visibilitychange', () => {
  if (!S || !S.student) return;
  if (document.visibilityState === 'hidden'){ S.tabLeaves++; awayStart = Date.now(); saveState(); }
  else if (awayStart){ S.awaySec += Math.round((Date.now() - awayStart) / 1000); awayStart = null; saveSoon(); }
});
setInterval(() => {
  if (!S || !S.student) return;
  const n = Date.now();
  if (document.visibilityState === 'visible' && n - lastInput < 60000){
    S.activeSec = (S.activeSec || 0) + 1;
    S.stationSec = S.stationSec || {};
    S.stationSec[S.current] = (S.stationSec[S.current] || 0) + 1;
  }
  if (document.visibilityState === 'visible' && !idleStart && n - lastInput >= 120000) idleStart = lastInput;
  if (!nudged && n - lastProgress > 180000){ nudged = true; ladders.forEach(l => l.nudge()); }
}, 1000);

function animIn(els, opts){
  if (!window.gsap || reduced()) return;
  const list = Array.isArray(els) ? els.filter(Boolean) : (els && els.length ? Array.from(els) : (els ? [els] : []));
  if (!list.length) return;
  gsap.from(list, Object.assign({y:12, opacity:0, duration:0.3, stagger:0.04, ease:'power2.out', clearProps:'transform,opacity'}, opts || {}));
}
const SVG_CHECK = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#197a4b"/><path d="M15 24.5l6.5 6.5L34 17.5" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_STAR = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#fcefb8"/><path d="M24 9l4.2 8.7 9.6 1.3-7 6.8 1.7 9.5L24 30.8l-8.5 4.5 1.7-9.5-7-6.8 9.6-1.3z" fill="#ddb22a" stroke="#b58900" stroke-width="1.5" stroke-linejoin="round"/></svg>';

let toastT = null;
function toast(text, svgStr){
  const t = $('#toast'); t.innerHTML = '';
  if (svgStr){ t.append(h('span', {class:'lottie-slot sm', html:svgStr})); }
  t.append(document.createTextNode(text));
  t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2500);
}
function celebrate(text){
  const isStar = text.indexOf('⭐') >= 0;
  toast(text, isStar ? SVG_STAR : SVG_CHECK);
  if (reduced()) return;
  const colors = ['#1e3a5f','#047857','#006bb6','#c44d00','#d89c14'];
  for (let i = 0; i < 24; i++){
    const c = h('div', {class:'confetti'});
    c.style.left = (25 + Math.random() * 50) + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.setProperty('--dx', ((Math.random() - .5) * 60) + 'vw');
    c.style.setProperty('--rot', (Math.random() * 720) + 'deg');
    c.style.animationDelay = (Math.random() * .22) + 's';
    document.body.append(c);
    setTimeout(() => c.remove(), 2000);
  }
}

function wordHelp(terms){
  const wrap = h('div', {class:'glossary'});
  const row = h('div', {class:'glossary-row'}, h('span', {class:'glossary-lbl'}, 'Wörter-Hilfe:'));
  const pop = h('div', {class:'g-pop', hidden:true});
  let openIdx = -1;
  const btns = terms.map((it, idx) => {
    const b = h('button', {class:'g-chip', type:'button', 'aria-expanded':'false'}, it.w);
    b.addEventListener('click', () => {
      openIdx = openIdx === idx ? -1 : idx;
      btns.forEach((x, j) => x.setAttribute('aria-expanded', j === openIdx ? 'true' : 'false'));
      if (openIdx < 0){ pop.hidden = true; return; }
      pop.innerHTML = '';
      pop.append(h('p', {}, h('strong', {}, it.w + ': '), it.t));
      pop.hidden = false;
    });
    row.append(b);
    return b;
  });
  wrap.append(row, pop);
  return wrap;
}
function merkeBox(title, sentences){
  return h('aside', {class:'merke'},
    h('span', {class:'lbl'}, 'MERKE'),
    h('div', {class:'merke-box'}, h('strong', {}, title), sentences.map(s => h('p', {}, s))));
}
function badge(id, part){ return h('span', {class:'badge', 'data-badge':id, 'data-part':part || ''}); }
function taskBlock(id, part, label, prompt){
  const t = TASKS[id];
  const box = h('section', {class:'task' + (t.type === 'zusatz' ? ' zusatz' : ''), id:'task-' + id + '-' + part});
  box.append(h('div', {class:'task-head'},
    h('span', {class:'tag' + (t.type === 'zusatz' ? ' tag-star' : '')}, label),
    h('p', {class:'prompt'}, prompt),
    badge(id, part)));
  return box;
}
function helpLadder(id, part, tips){
  const t = T(id); t.help = t.help || {};
  let n = t.help[part] || 0;
  const wrap = h('div', {class:'help'});
  const list = h('div', {class:'help', style:'gap:10px'});
  const btn = h('button', {class:'btn-help', type:'button'});
  const confirmRow = h('div', {class:'confirm', hidden:true});
  function show(i){
    const tip = tips[i];
    const d = h('div', {class:'tip'}, h('strong', {}, `Tipp ${i + 1}: `));
    if (tip.html) d.append(h('span', {html:tip.html}));
    if (tip.node) d.append(tip.node());
    list.append(d);
  }
  function label(){
    if (n >= tips.length){ btn.hidden = true; return; }
    btn.hidden = false;
    btn.textContent = tips[n].solution ? '🆘 Lösungshilfe zeigen' : (n === 0 ? '💡 Tipp anzeigen' : '💡 Noch ein Tipp');
  }
  for (let i = 0; i < Math.min(n, tips.length); i++) if (!tips[i].solution) show(i);
  btn.addEventListener('click', () => {
    wrap.classList.remove('nudge');
    if (tips[n].solution){ confirmRow.hidden = false; return; }
    show(n); n++; t.help[part] = n;
    t.hints = Object.values(t.help).reduce((a, b) => a + b, 0);
    touch(id); saveState(); label();
  });
  confirmRow.append(
    h('span', {}, 'Eine Antwort wird dir gezeigt (wird gespeichert). Möchtest du das?'),
    h('button', {class:'btn small', type:'button', onclick:() => {
      confirmRow.hidden = true; t.solutionCount = (t.solutionCount || 0) + 1; touch(id);
      tips[n].action(); saveState();
    }}, 'Ja, zeigen'),
    h('button', {class:'btn small ghost', type:'button', onclick:() => { confirmRow.hidden = true; }}, 'Nein, selbst probieren'));
  wrap.append(list, btn, confirmRow);
  label();
  const api = {el:wrap, nudge(){ if (T(id).status !== 'erledigt' && !btn.hidden) wrap.classList.add('nudge'); }};
  ladders.push(api);
  return api;
}

function sortTask(id, part, cfg){
  const p = P(id, part), tObj = T(id);
  const level = cfg.level || (ENH() ? ENH().getTaskLevel(tObj, p) : 'standard');
  const solvedHere = isSolvedInLevel(p, level);
  const locked = solvedHere ? (p.locked || []) : [];
  p.locked = p.locked || []; p.checks = p.checks || 0;
  const root = h('div', {class:'sort', style:'display:flex;flex-direction:column;gap:18px'});
  const pool = h('div', {class:'pool'});
  const bucketsEl = h('div', {class:'buckets'});
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const focusBox = level === 'einsteiger' ? h('div', {class:'sort-focus'}) : null;
  const cardEls = {}, bodies = {};
  let selected = null;
  const cardsOrder = shuffle(cfg.cards);

  function updateFocusView(){
    if (!focusBox) return;
    const unplaced = cardsOrder.filter(c => cardEls[c.id].parentElement === pool || cardEls[c.id].parentElement === focusBox);
    const totalOpen = cfg.cards.filter(c => !locked.includes(c.id)).length;
    const doneInBuckets = totalOpen - unplaced.length;
    unplaced.forEach(c => { if (cardEls[c.id].parentElement !== pool) pool.append(cardEls[c.id]); });
    focusBox.innerHTML = '';
    if (!unplaced.length){
      focusBox.hidden = true;
      return;
    }
    focusBox.hidden = false;
    const curCard = unplaced[0];
    curCard && (cardEls[curCard.id].hidden = false);
    focusBox.append(
      h('span', {class:'sort-focus-meta'}, `Einsteiger-Schritt: Karte ${doneInBuckets + 1} von ${totalOpen} – wohin passt diese Karte? Klicke unten auf das passende Feld!`),
      cardEls[curCard.id]
    );
    cardsOrder.forEach(c => {
      if (c.id !== curCard.id && cardEls[c.id].parentElement === pool) cardEls[c.id].hidden = true;
    });
    select(curCard.id);
  }

  cfg.buckets.forEach(b => {
    const body = h('div', {class:'bucket-body'});
    const be = h('div', {class:'bucket', 'data-b':b.id},
      h('div', {class:'bucket-head'}, b.icon ? h('span', {class:'b-icon'}, b.icon) : null, h('span', {}, b.label)), body);
    be.addEventListener('click', e => { if (!e.target.closest('.card') && selected) place(selected, b.id); });
    be.addEventListener('dragover', e => { e.preventDefault(); be.classList.add('over'); });
    be.addEventListener('dragleave', () => be.classList.remove('over'));
    be.addEventListener('drop', e => { e.preventDefault(); be.classList.remove('over'); const cid = e.dataTransfer.getData('text/plain'); if (cardEls[cid]) place(cid, b.id); });
    bodies[b.id] = body; bucketsEl.append(be);
  });
  pool.addEventListener('dragover', e => e.preventDefault());
  pool.addEventListener('drop', e => { e.preventDefault(); const cid = e.dataTransfer.getData('text/plain'); if (cardEls[cid] && !cardEls[cid].classList.contains('locked')){ cardEls[cid].hidden = false; pool.append(cardEls[cid]); updateFocusView(); } });
  cardsOrder.forEach(c => {
    const ce = h('button', {class:'card', type:'button', draggable:'true', 'data-c':c.id},
      c.icon ? h('span', {class:'c-icon'}, c.icon) : null, h('span', {}, c.text));
    ce.addEventListener('click', () => {
      if (ce.classList.contains('locked')) return;
      if (ce.parentElement !== pool && (!focusBox || ce.parentElement !== focusBox)){
        pool.append(ce); ce.hidden = false; select(null); updateFocusView(); return;
      }
      select(selected === c.id ? null : c.id);
    });
    ce.addEventListener('dragstart', e => { if (ce.classList.contains('locked')){ e.preventDefault(); return; } e.dataTransfer.setData('text/plain', c.id); });
    cardEls[c.id] = ce;
    if (locked.includes(c.id)){ ce.classList.add('locked'); bodies[c.b].append(ce); } else pool.append(ce);
  });
  function select(cid){ selected = cid; Object.values(cardEls).forEach(e => e.classList.toggle('sel', e.dataset.c === cid)); root.classList.toggle('has-sel', !!cid); }
  function place(cid, bid){
    const ce = cardEls[cid];
    if (!ce || ce.classList.contains('locked')) return;
    ce.hidden = false;
    bodies[bid].append(ce);
    select(null);
    touch(id);
    showFb(fb, '', '');
    updateFocusView();
  }
  const checkBtn = h('button', {class:'btn', type:'button'}, 'Prüfen');
  const tips = (cfg.tips || []).map(t => typeof t === 'string' ? {html:t} : t).concat([{solution:true, action(){
    const open = cfg.cards.filter(c => !locked.includes(c.id));
    if (!open.length) return;
    const c = open[Math.floor(Math.random() * open.length)];
    locked.push(c.id); if (solvedHere) p.locked = locked;
    p.solved = (p.solved || 0) + 1;
    const ce = cardEls[c.id]; ce.hidden = false; ce.classList.add('locked', 'pop'); bodies[c.b].append(ce);
    showFb(fb, 'warn', 'Eine Karte wurde richtig einsortiert.');
    updateFocusView();
    finishIfAll();
  }}]);
  const ladder = helpLadder(id, part, tips);
  const guard = ENH() ? ENH().createAntiGuessGuard(tObj, p, {
    onOpenTip(){ const hb = ladder.el.querySelector('.btn-help'); if (hb && !hb.hidden) hb.click(); },
    onSwitchEinsteiger: cfg.onSwitchLevel ? () => cfg.onSwitchLevel('einsteiger') : null
  }) : null;
  function finishIfAll(){
    if (cfg.cards.every(c => locked.includes(c.id))){
      if (guard) guard.recordSuccess();
      p.locked = locked.slice();
      partDone(id, part, {level, score:p.firstScore == null ? cfg.cards.length : p.firstScore, max:cfg.cards.length});
      showFb(fb, 'good', 'Alles richtig! 🎉');
      checkBtn.hidden = true; return true;
    }
    return false;
  }
  function check(){
    const open = cfg.cards.filter(c => !locked.includes(c.id));
    const unplaced = open.filter(c => cardEls[c.id].parentElement === pool || (focusBox && cardEls[c.id].parentElement === focusBox));
    if (unplaced.length){ showFb(fb, 'warn', `Es fehlen noch ${unplaced.length} Karten.`); return; }
    let right = 0, wrong = 0;
    const isProfiFirst = level === 'profi' && p.checks === 0;
    open.forEach(c => {
      const ce = cardEls[c.id];
      const bid = ce.parentElement.parentElement.dataset.b;
      if (bid === c.b){
        right++;
        if (!isProfiFirst){ locked.push(c.id); ce.classList.add('locked', 'pop'); }
      } else {
        wrong++;
        if (!isProfiFirst){
          ce.classList.add('shake');
          setTimeout(() => { ce.classList.remove('shake'); pool.append(ce); updateFocusView(); }, 520);
        }
      }
    });
    if (solvedHere || !p.done) p.locked = locked.slice();
    p.checks++; p.wrongTotal = (p.wrongTotal || 0) + wrong; tObj.attempts++;
    if (p.firstScore == null) p.firstScore = right;
    if (isProfiFirst && wrong === 0){
      open.forEach(c => { locked.push(c.id); cardEls[c.id].classList.add('locked', 'pop'); });
      p.locked = locked.slice();
    }
    if (!finishIfAll()){
      const gRes = guard ? guard.recordWrong(checkBtn) : {triggered:false, nudgeEl:null};
      let msgTxt = isProfiFirst
        ? `${right} richtig, ${wrong} falsch. Profi-Check: Finde und verschiebe die falschen Karten selbst!`
        : `${right} richtig, ${wrong} noch falsch. Probier es nochmal!`;
      if (gRes.triggered) msgTxt += ' (Kurze Lesepause aktiviert)';
      showFb(fb, 'bad', msgTxt, gRes.nudgeEl);
      if (p.checks >= 2) ladder.nudge();
      saveState();
    }
  }
  checkBtn.addEventListener('click', check);
  if (level === 'einsteiger' && cfg.tips && cfg.tips.length){
    const firstTip = typeof cfg.tips[0] === 'string' ? cfg.tips[0] : (cfg.tips[0].html || '');
    if (firstTip) root.append(h('div', {class:'tip', html:'<strong>Einsteiger-Hilfe: </strong>' + firstTip}));
  }
  root.append(h('p', {class:'hint-line'}, level === 'einsteiger'
    ? 'Schau dir die aktive Karte an und klicke auf das passende Zielfeld.'
    : 'Klicke auf eine Karte und dann auf das passende Feld (oder ziehe sie mit der Maus).'),
    focusBox, focusBox ? null : pool, bucketsEl, h('div', {class:'row'}, checkBtn), fb, ladder.el);
  if (focusBox) updateFocusView();
  if (solvedHere){ checkBtn.hidden = true; if (focusBox) focusBox.hidden = true; showFb(fb, 'good', 'Alles richtig! 🎉'); }
  return root;
}

function gapTask(id, part, cfg){
  const p = P(id, part), tObj = T(id);
  const level = cfg.level || (ENH() ? ENH().getTaskLevel(tObj, p) : 'standard');
  const solvedHere = isSolvedInLevel(p, level);
  const locked = solvedHere ? Object.assign({}, p.locked || {}) : {};
  p.locked = p.locked || {}; p.checks = p.checks || 0;
  const doneMsg = cfg.doneMsg || 'Alles richtig! 🎉';
  const answers = cfg.segments.filter(s => typeof s === 'object').map(s => s.gap);
  const cur = {}; let sel = null;
  const textEl = h('div', {class:'gaptext'});
  const bank = h('div', {class:'bank'});
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const gapEls = [], wordEls = {};
  const isProfi = level === 'profi';

  let gi = 0;
  cfg.segments.forEach(s => {
    if (s === '\n'){ textEl.append(h('br')); return; }
    if (typeof s === 'string'){ textEl.append(s); return; }
    const idx = gi++;
    if (isProfi){
      const inp = h('input', {type:'text', class:'gap-input', placeholder:'Begriff …', 'aria-label':`Lücke ${idx + 1}`, autocomplete:'off'});
      if (locked[idx]){ inp.value = locked[idx]; inp.disabled = true; inp.classList.add('locked'); }
      inp.addEventListener('input', () => { touch(id); showFb(fb, '', ''); });
      gapEls.push(inp); textEl.append(inp);
    } else {
      const g = h('button', {class:'gap', type:'button'});
      g.addEventListener('click', () => {
        if (locked[idx]) return;
        if (cur[idx]){ wordEls[cur[idx]].disabled = false; delete cur[idx]; sel = idx; }
        else sel = (sel === idx ? null : idx);
        render(); touch(id);
      });
      gapEls.push(g); textEl.append(g);
    }
  });

  if (!isProfi){
    const bankWords = level === 'einsteiger'
      ? shuffle(answers.slice())
      : shuffle(cfg.bank);
    bankWords.forEach(w => {
      const b = h('button', {class:'word', type:'button'}, w);
      b.addEventListener('click', () => {
        let target = sel;
        if (target == null || locked[target] || cur[target]) target = gapEls.findIndex((_, i) => !locked[i] && !cur[i]);
        if (target < 0) return;
        cur[target] = w; b.disabled = true; sel = null; render(); touch(id); showFb(fb, '', '');
      });
      wordEls[w] = b; bank.append(b);
    });
    Object.values(locked).forEach(w => { if (wordEls[w]) wordEls[w].disabled = true; });
  }

  function render(){
    if (isProfi) return;
    gapEls.forEach((g, i) => {
      const w = locked[i] || cur[i];
      const hintTxt = level === 'einsteiger' ? (answers[i].slice(0, 1) + '……') : '…………';
      g.textContent = w || hintTxt;
      g.classList.toggle('locked', !!locked[i]);
      g.classList.toggle('sel', sel === i);
    });
  }
  const checkBtn = h('button', {class:'btn', type:'button'}, 'Prüfen');
  const tips = (cfg.tips || []).map(t => typeof t === 'string' ? {html:t} : t).concat([{solution:true, action(){
    const open = answers.map((_, i) => i).filter(i => !locked[i]);
    if (!open.length) return;
    const i = open[Math.floor(Math.random() * open.length)];
    if (isProfi){
      gapEls[i].value = answers[i]; gapEls[i].disabled = true; gapEls[i].classList.add('locked');
    } else {
      if (cur[i]){ wordEls[cur[i]].disabled = false; delete cur[i]; }
      for (const k of Object.keys(cur)) if (cur[k] === answers[i]) delete cur[k];
      if (wordEls[answers[i]]) wordEls[answers[i]].disabled = true;
    }
    locked[i] = answers[i]; if (solvedHere || !p.done) p.locked = Object.assign({}, locked);
    p.solved = (p.solved || 0) + 1;
    render(); showFb(fb, 'warn', 'Eine Lücke wurde ausgefüllt.'); finishIfAll();
  }}]);
  const ladder = helpLadder(id, part, tips);
  const guard = ENH() ? ENH().createAntiGuessGuard(tObj, p, {
    onOpenTip(){ const hb = ladder.el.querySelector('.btn-help'); if (hb && !hb.hidden) hb.click(); },
    onSwitchEinsteiger: cfg.onSwitchLevel ? () => cfg.onSwitchLevel('einsteiger') : null
  }) : null;
  function finishIfAll(){
    if (answers.every((_, i) => locked[i])){
      if (guard) guard.recordSuccess();
      p.locked = Object.assign({}, locked);
      partDone(id, part, {level, score:p.firstScore == null ? answers.length : p.firstScore, max:answers.length});
      showFb(fb, 'good', doneMsg);
      checkBtn.hidden = true; return true;
    }
    return false;
  }
  function check(){
    const open = answers.map((_, i) => i).filter(i => !locked[i]);
    if (isProfi){
      const empty = open.filter(i => !gapEls[i].value.trim());
      if (empty.length){ showFb(fb, 'warn', `Es fehlen noch ${empty.length} Lücken.`); return; }
      let right = 0, wrong = 0;
      open.forEach(i => {
        if (gapEls[i].value.trim().toLowerCase() === answers[i].toLowerCase()){
          right++; locked[i] = answers[i]; gapEls[i].value = answers[i]; gapEls[i].disabled = true; gapEls[i].classList.add('locked');
        } else {
          wrong++; gapEls[i].classList.add('shake'); setTimeout(() => gapEls[i].classList.remove('shake'), 500);
        }
      });
      p.checks++; p.wrongTotal = (p.wrongTotal || 0) + wrong; tObj.attempts++;
      if (p.firstScore == null) p.firstScore = right;
      if (!finishIfAll()){
        const gRes = guard ? guard.recordWrong(checkBtn) : {triggered:false, nudgeEl:null};
        showFb(fb, 'bad', `${right} richtig, ${wrong} falsch. Überprüfe die Schreibung!` + (gRes.triggered ? ' (Kurze Lesepause aktiviert)' : ''), gRes.nudgeEl);
        if (p.checks >= 2) ladder.nudge();
        saveState();
      }
      return;
    }
    const empty = open.filter(i => !cur[i]);
    if (empty.length){ showFb(fb, 'warn', `Es fehlen noch ${empty.length} Lücken.`); return; }
    let right = 0, wrong = 0;
    open.forEach(i => {
      if (cur[i] === answers[i]){ right++; locked[i] = cur[i]; delete cur[i]; }
      else { wrong++; if (wordEls[cur[i]]) wordEls[cur[i]].disabled = false; delete cur[i]; gapEls[i].classList.add('shake'); setTimeout(() => gapEls[i].classList.remove('shake'), 500); }
    });
    if (solvedHere || !p.done) p.locked = Object.assign({}, locked);
    p.checks++; p.wrongTotal = (p.wrongTotal || 0) + wrong; tObj.attempts++;
    if (p.firstScore == null) p.firstScore = right;
    render();
    if (!finishIfAll()){
      const gRes = guard ? guard.recordWrong(checkBtn) : {triggered:false, nudgeEl:null};
      showFb(fb, 'bad', `${right} richtig, ${wrong} falsch. Versuch es nochmal!` + (gRes.triggered ? ' (Kurze Lesepause aktiviert)' : ''), gRes.nudgeEl);
      if (p.checks >= 2) ladder.nudge();
      saveState();
    }
  }
  checkBtn.addEventListener('click', check);
  render();
  if (solvedHere){ checkBtn.hidden = true; showFb(fb, 'good', doneMsg); }
  return h('div', {style:'display:flex;flex-direction:column;gap:18px'},
    h('p', {class:'hint-line'}, isProfi
      ? 'Profi-Modus: Tippe die passenden Fachbegriffe selbst in die Lücken ein.'
      : level === 'einsteiger'
        ? 'Einsteiger-Modus: Alle Wörter in der Bank gehören in die Lücken – der Anfangsbuchstabe hilft dir!'
        : 'Klicke auf ein Wort unten. Es springt in die nächste freie Lücke.'),
    textEl, isProfi ? null : bank, h('div', {class:'row'}, checkBtn), fb, ladder.el);
}

function mcTask(id, part, cfg){
  const p = P(id, part), tObj = T(id);
  const level = cfg.level || (ENH() ? ENH().getTaskLevel(tObj, p) : 'standard');
  const solvedHere = isSolvedInLevel(p, level);
  p.wrong = p.wrong || [];
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const box = h('div', {class:'mc'});
  if (cfg.q) box.append(h('p', {style:'font-weight:600;font-size:18px'}, cfg.q));
  const keys = 'ABCDEF';
  let entries = cfg.options.map((o, i) => ({o, i}));
  if (level === 'einsteiger' && entries.length >= 3){
    const firstWrong = entries.findIndex(x => x.i !== cfg.correct);
    if (firstWrong >= 0) entries.splice(firstWrong, 1);
  } else if (level === 'profi'){
    entries = shuffle(entries);
  }
  const optBtns = [];
  const guard = ENH() ? ENH().createAntiGuessGuard(tObj, p, {
    onSwitchEinsteiger: cfg.onSwitchLevel ? () => cfg.onSwitchLevel('einsteiger') : null
  }) : null;
  entries.forEach((entry, visIdx) => {
    const o = entry.o, i = entry.i;
    const b = h('button', {class:'opt', type:'button'}, h('span', {class:'k'}, keys[visIdx]), h('span', {}, o));
    if (solvedHere){ b.disabled = true; if (i === cfg.correct) b.classList.add('good'); }
    else if (p.wrong.includes(i)){ b.disabled = true; b.classList.add('bad'); }
    optBtns.push(b);
    b.addEventListener('click', () => {
      if (isSolvedInLevel(p, level)) return;
      touch(id); tObj.attempts++;
      if (p.firstChoice == null) p.firstChoice = o;
      if (i === cfg.correct){
        if (guard) guard.recordSuccess();
        b.classList.add('good');
        box.querySelectorAll('.opt').forEach(x => x.disabled = true);
        showFb(fb, 'good', cfg.good || 'Richtig! 🎉');
        partDone(id, part, {level, score:p.wrong.length === 0 ? 1 : 0, max:1, answer:o});
      } else {
        if (!p.wrong.includes(i)) p.wrong.push(i);
        b.classList.add('bad'); b.disabled = true;
        const gRes = guard ? guard.recordWrong(optBtns, 2200) : {triggered:false, nudgeEl:null};
        const msgTxt = ((cfg.bad && cfg.bad[i]) || 'Nicht ganz. Lies noch einmal genau.') + (gRes.triggered ? ' (Kurze Lesepause)' : '');
        showFb(fb, 'bad', msgTxt, gRes.nudgeEl);
        saveState();
      }
    });
    box.append(b);
  });
  if (solvedHere){ showFb(fb, 'good', cfg.good || 'Richtig! 🎉'); }
  box.append(fb);
  return box;
}

function checkList(id, part, cfg){
  const p = P(id, part), tObj = T(id);
  const level = cfg.level || (ENH() ? ENH().getTaskLevel(tObj, p) : 'standard');
  const solvedHere = isSolvedInLevel(p, level);
  p.checks = p.checks || 0;
  const OPTS = cfg.opts, need = OPTS.filter(o => o.ok).length;
  const anchorIdx = level === 'einsteiger' ? OPTS.findIndex(o => o.ok) : -1;
  const sel = new Set(solvedHere ? OPTS.map((o, i) => o.ok ? i : -1).filter(i => i >= 0) : (p.selected || []));
  if (anchorIdx >= 0) sel.add(anchorIdx);
  const list = h('div', {class:'checklist'});
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const labels = [];
  OPTS.forEach((o, i) => {
    const cid = `${id}-${part}-${i}`;
    const isAnchor = i === anchorIdx;
    const cb = h('input', {type:'checkbox', id:cid}); cb.checked = sel.has(i); cb.disabled = solvedHere || isAnchor;
    cb.addEventListener('change', () => { cb.checked ? sel.add(i) : sel.delete(i); labels[i].classList.remove('good', 'bad'); touch(id); });
    const lab = h('label', {class:'check' + (isAnchor ? ' good' : ''), for:cid}, cb, h('span', {}, o.t + (isAnchor ? ' ✓ (Einsteiger-Anker)' : '')));
    if (solvedHere && o.ok) lab.classList.add('good');
    labels.push(lab); list.append(lab);
  });
  const btn = h('button', {class:'btn', type:'button'}, 'Prüfen');
  const tips = (cfg.tips || []).map(t => typeof t === 'string' ? {html:t} : t).concat([{solution:true, action(){
    const miss = OPTS.map((o, i) => i).filter(i => OPTS[i].ok && !sel.has(i));
    if (!miss.length){ showFb(fb, 'warn', 'Entferne die falschen Kreuze.'); return; }
    const i = miss[0]; sel.add(i); $('#' + `${id}-${part}-${i}`).checked = true; labels[i].classList.add('good');
    showFb(fb, 'warn', 'Eine richtige Antwort wurde angekreuzt.');
  }}]);
  const ladder = helpLadder(id, part, tips);
  const guard = ENH() ? ENH().createAntiGuessGuard(tObj, p, {
    onOpenTip(){ const hb = ladder.el.querySelector('.btn-help'); if (hb && !hb.hidden) hb.click(); },
    onSwitchEinsteiger: cfg.onSwitchLevel ? () => cfg.onSwitchLevel('einsteiger') : null
  }) : null;
  btn.addEventListener('click', () => {
    if (!sel.size){ showFb(fb, 'warn', 'Kreuze zuerst etwas an.'); return; }
    let right = 0, wrong = 0;
    const isProfiFirst = level === 'profi' && p.checks === 0;
    OPTS.forEach((o, i) => {
      if (i !== anchorIdx) labels[i].classList.remove('good', 'bad');
      if (sel.has(i)){
        if (o.ok){ right++; if (!isProfiFirst) labels[i].classList.add('good'); }
        else { wrong++; if (!isProfiFirst) labels[i].classList.add('bad'); }
      }
    });
    p.checks++; tObj.attempts++;
    if (p.firstScore == null) p.firstScore = Math.max(0, right - wrong);
    p.selected = [...sel];
    if (right === need && wrong === 0){
      if (guard) guard.recordSuccess();
      OPTS.forEach((o, i) => { if (o.ok) labels[i].classList.add('good'); });
      partDone(id, part, {level, score:p.firstScore, max:need, answer:[...sel].map(i => OPTS[i].t)});
      showFb(fb, 'good', cfg.doneMsg || 'Alles richtig! 🎉');
      btn.hidden = true; list.querySelectorAll('input').forEach(x => x.disabled = true);
    } else {
      const gRes = guard ? guard.recordWrong(btn) : {triggered:false, nudgeEl:null};
      let msgTxt = isProfiFirst
        ? `Profi-Check: ${right} von ${need} richtig, ${wrong} falsch. Überprüfe deine Auswahl selbst!`
        : (wrong ? `${wrong} Kreuz passt nicht (rot). ` : 'Gut! ') + (right < need ? `Es fehlen noch ${need - right} richtige.` : '');
      if (gRes.triggered) msgTxt += ' (Kurze Lesepause aktiviert)';
      showFb(fb, 'bad', msgTxt, gRes.nudgeEl);
      if (p.checks >= 2) ladder.nudge();
      saveState();
    }
  });
  if (solvedHere){ btn.hidden = true; showFb(fb, 'good', cfg.doneMsg || 'Alles richtig! 🎉'); }
  const hint = level === 'einsteiger'
    ? h('p', {class:'hint-line'}, `Einsteiger-Hilfe: Es sind insgesamt genau ${need} Aussagen richtig (eine ist schon markiert).`)
    : null;
  return h('div', {style:'display:flex;flex-direction:column;gap:18px'}, hint, list, h('div', {class:'row'}, btn), fb, ladder.el);
}

function textTask(id, part, cfg){
  if (ENH()){
    return ENH().renderTextTaskDiff(id, part, LESSON.id, cfg, {
      h, P, T, touch, partDone, saveState, saveSoon, countWords, shuffle, iso, helpLadder
    });
  }
  const p = P(id, part);
  const ta = h('textarea', {id:`ta-${id}-${part}`, rows:cfg.rows || 4, placeholder:cfg.placeholder || 'Schreibe hier …', spellcheck:'true'});
  ta.value = p.text != null ? p.text : (p.draft || '');
  const cnt = h('span', {class:'count'});
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const saveBtn = h('button', {class:'btn', type:'button'}, 'Antwort speichern');
  function upd(){
    const w = countWords(ta.value);
    cnt.textContent = `${w} ${w === 1 ? 'Wort' : 'Wörter'} (mindestens ${cfg.min})`;
    cnt.classList.toggle('ok', w >= cfg.min);
    saveBtn.disabled = w < cfg.min;
  }
  ta.addEventListener('input', () => { touch(id); upd(); });
  saveBtn.addEventListener('click', () => {
    const txt = ta.value.trim();
    partDone(id, part, {text:txt, words:countWords(txt), saves:(p.saves || 0) + 1, savedAt:iso()});
    showFb(fb, 'good', 'Gespeichert ✓');
  });
  upd();
  if (p.done && p.text != null) showFb(fb, 'good', 'Gespeichert ✓');
  return h('div', {class:'text-task'}, ta, h('div', {class:'row'}, saveBtn, cnt), fb);
}

function rateTask(id, part, cfg){
  const p = P(id, part); p.answers = p.answers || {};
  const grid = h('div', {class:'rate'});
  const fb = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
  const LV = [['😀', 'Kann ich gut'], ['🙂', 'Geht so'], ['😕', 'Noch unsicher']];
  cfg.items.forEach(it => {
    const opts = h('div', {class:'opts'});
    LV.forEach(l => {
      const b = h('button', {type:'button', 'aria-pressed':p.answers[it.k] === l[1] ? 'true' : 'false'}, l[0] + ' ' + l[1]);
      b.addEventListener('click', () => {
        p.answers[it.k] = l[1]; touch(id);
        opts.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true');
        if (cfg.items.every(x => p.answers[x.k])){ partDone(id, part, {answers:Object.assign({}, p.answers)}); showFb(fb, 'good', 'Danke! ✓'); } else saveSoon();
      });
      opts.append(b);
    });
    grid.append(h('div', {class:'rate-row'}, h('span', {style:'font-weight:500'}, it.label), opts));
  });
  if (p.done) showFb(fb, 'good', 'Danke! ✓');
  return h('div', {style:'display:flex;flex-direction:column;gap:14px'}, grid, fb);
}

function stepsTask(id, part, cfg){
  const p = P(id, part), tObj = T(id);
  const level = cfg.level || (ENH() ? ENH().getTaskLevel(tObj, p) : 'standard');
  const solvedHere = isSolvedInLevel(p, level);
  const root = h('div', {class:'sim-wrap'});
  let sim, steps, done, cur, sol, wrong, finished, metaEl, listEl, fbEl, ladderEl, guard;
  const firstUndone = () => steps.findIndex((_, k) => !done.has(k));
  const setMsg = (t, cls, extra) => showFb(fbEl, cls || '', t || '', extra);
  function build(){
    sim = cfg.make(); steps = cfg.steps(sim);
    done = new Set(); sol = new Set(); cur = 0; wrong = 0; finished = solvedHere;
    if (finished) steps.forEach((_, k) => done.add(k));
    root.innerHTML = '';
    metaEl = h('div', {class:'meta'}); listEl = h('ol', {class:'sl'});
    fbEl = h('div', {class:'task-fb', role:'status', 'aria-live':'polite', hidden:true});
    ladderEl = h('div', {});
    guard = ENH() ? ENH().createAntiGuessGuard(tObj, p, {
      onOpenTip(){ const hb = ladderEl.querySelector('.btn-help'); if (hb && !hb.hidden) hb.click(); },
      onSwitchEinsteiger: cfg.onSwitchLevel ? () => cfg.onSwitchLevel('einsteiger') : null
    }) : null;
    const box = h('div', {class:'steps-box'}, metaEl, listEl);
    const controls = h('div', {class:'row'}, h('button', {class:'btn small ghost', type:'button', onclick:() => build()}, '↺ Neu starten'));
    root.append(box, sim.el, fbEl, controls, ladderEl);
    sim.setEmit(onEvent);
    if (finished) setMsg('Schon geschafft! Du darfst gern noch weiter üben.', 'good');
    drawSteps();
  }
  function drawSteps(){
    const n = steps.length;
    metaEl.innerHTML = '';
    const dots = h('div', {class:'dots', 'aria-hidden':'true'});
    steps.forEach((_, k) => dots.append(h('i', {class:done.has(k) ? 'd' : (k === cur && !finished ? 'a' : '')})));
    metaEl.append(h('span', {}, finished || done.size === n ? 'Alle Schritte geschafft ✓' : `Schritt ${cur + 1} von ${n}`), dots);
    listEl.innerHTML = '';
    steps.forEach((s, k) => {
      if (done.has(k)) listEl.append(h('li', {class:'done'}, h('span', {class:'n'}, '✓'), h('span', {class:'t'}, s.short)));
      else if (k === cur) listEl.append(h('li', {class:'active'}, h('span', {class:'n'}, k + 1), h('span', {class:'t', html:s.text})));
    });
    if (!finished && level !== 'profi' && cur < n - 1) listEl.append(h('li', {class:'later'}, `Danach noch ${n - cur - 1} ${n - cur - 1 === 1 ? 'Schritt' : 'Schritte'}.`));
    ladderEl.innerHTML = '';
    if (!finished && done.size < n){
      const k = firstUndone(), s = steps[k];
      if (level === 'einsteiger'){
        if (s.tips && s.tips.length) listEl.append(h('li', {class:'later', html:'<b>Einsteiger-Tipp:</b> ' + s.tips[0]}));
        if (s.hl) try { sim.hl(s.hl(sim)); } catch(e){}
      }
      const tips = (s.tips || []).map(t => ({html:t}));
      if (s.hl) tips.push({html:'', node:() => { sim.hl(s.hl(sim)); return h('span', {}, 'Die richtige Stelle blinkt gelb. 🟡'); }});
      if (s.solve) tips.push({solution:true, action(){ sol.add(k); s.solve(sim); }});
      ladderEl.append(helpLadder(id, part + '_s' + k, tips).el);
    }
  }
  function completeStep(k){
    done.add(k); cur = k + 1;
    if (done.size >= steps.length) return finish();
    drawSteps();
  }
  function finish(){
    finished = true;
    if (guard) guard.recordSuccess();
    partDone(id, part, {level, score:Math.max(0, steps.length - sol.size), max:steps.length, wrong, lösungshilfen:sol.size});
    setMsg('Geschafft! 🎉', 'good'); drawSteps();
  }
  function onEvent(ev){
    if (finished) return;
    touch(id);
    const r = steps[cur].test(ev, sim);
    if (r === true){
      if (guard) guard.recordSuccess();
      setMsg('Richtig! ✓', 'good');
      completeStep(cur);
    } else if (typeof r === 'string'){
      wrong++; p.wrong = wrong; tObj.attempts++;
      const gRes = guard ? guard.recordWrong(null, 2000) : {triggered:false, nudgeEl:null};
      setMsg(r + (gRes.triggered ? ' (Lies kurz den Schritt-Tipp!)' : ''), 'warn', gRes.nudgeEl);
      saveSoon();
      if (wrong % 3 === 0) ladders.forEach(l => l.nudge());
    }
  }
  build();
  return root;
}

function pageHead(pg, title, introText){
  const idx = PAGES.findIndex(x => x.id === pg.id);
  const totalMain = PAGES.filter(x => !x.zusatz && x.id !== 'ende').length;
  const ey = pg.zusatz ? 'Zusatz ⭐' : pg.id === 'ende' ? 'Zum Schluss' : `Seite ${idx + 1} von ${totalMain}`;
  return h('div', {class:'st-head'},
    h('div', {class:'head-tags'},
      h('span', {class:'eyebrow'}, ey),
      pg.qr ? h('span', {class:'qr-chip'}, `📱 Buch-Code ${pg.qr}`) : null),
    h('h2', {}, title),
    introText ? h('p', {class:'intro', html:introText}) : null);
}
function pager(pg){
  const i = PAGES.findIndex(x => x.id === pg.id);
  const prev = PAGES[i - 1], nx = PAGES[i + 1];
  return h('div', {class:'pager'},
    prev ? h('button', {class:'btn ghost', type:'button', onclick:() => go(prev.id)}, '← Zurück') : h('span'),
    nx ? h('button', {class:'btn big', type:'button', onclick:() => go(nx.id)}, nx.id === 'ende' ? 'Zum Abgeben →' : 'Weiter →') : h('span'));
}

function summary(st){
  const tasks = st.tasks || {};
  const done = PFLICHT.filter(k => tasks[k] && tasks[k].status === 'erledigt').length;
  const zus = Object.keys(TASKS).filter(k => TASKS[k].type === 'zusatz');
  return {done, total:PFLICHT.length, pct:Math.round(done / PFLICHT.length * 100), zusDone:zus.filter(k => tasks[k] && tasks[k].status === 'erledigt').length, zusTotal:zus.length};
}
function calcStars(st){
  if (RAT()){
    const list = Object.keys(TASKS).map(k => Object.assign({id:k}, TASKS[k]));
    const r = RAT().calcStationRating(st, list);
    return Object.assign(r, {count:r.stars});
  }
  const s = summary(st), tasks = st.tasks || {};
  let aP = 0, aM = 0;
  PFLICHT.forEach(k => {
    if (TASKS[k].max){
      aM += TASKS[k].max;
      const t = tasks[k];
      if (t) Object.values(t.parts || {}).forEach(p => { if (p.max) aP += p.score || 0; });
    }
  });
  const pctAuto = aM ? Math.min(100, Math.round(aP / aM * 100)) : 100;
  const star1 = s.done === s.total;
  const star2 = star1 && pctAuto >= 80;
  const star3 = s.zusDone > 0;
  const legacyCount = (star1 ? 1 : 0) + (star2 ? 1 : 0) + (star3 ? 1 : 0);
  const stars5 = legacyCount === 0 ? 0 : (legacyCount === 3 && pctAuto >= 90 ? 5 : legacyCount + 2);
  return {star1, star2, star3, stars:stars5, maxStars:5, count:stars5, note:stars5 ? Math.max(1, 6 - stars5) : null, gradeLabel:'', qualityPct:pctAuto, pctAuto, levels:{einsteiger:0,standard:s.done,profi:0}, guessCount:0, solutionCount:0, hintsCount:0};
}
function shortTaskName(t){
  return String((t && t.title) || 'Aufgabe').replace(/^Aufgabe\s+[0-9a-zA-Z&\s]+:\s*/i, '').replace(/^Zusatz\s*⭐?\s*/i, '').trim();
}
function buildHvhFeedback(st){
  const s = summary(st), tasks = st.tasks || {};
  const donePflicht = PFLICHT.filter(k => tasks[k] && tasks[k].status === 'erledigt');
  const openPflicht = PFLICHT.filter(k => !tasks[k] || tasks[k].status !== 'erledigt');
  const openZusatz = Object.keys(TASKS).filter(k => TASKS[k].type === 'zusatz' && (!tasks[k] || tasks[k].status !== 'erledigt'));
  const startedAny = Object.values(tasks).some(t => t && t.status !== 'offen');
  const best = donePflicht[0];
  const nextK = openPflicht[0] || openZusatz[0] || null;
  const p1 = s.done === s.total && best ? `Du hast alle ${s.total} Pflichtaufgaben geschafft! Stark bei „${shortTaskName(TASKS[best])}“.`
    : s.done > 0 && best ? `Du hast ${s.done} von ${s.total} Pflichtaufgaben fertig. Gut lief „${shortTaskName(TASKS[best])}“.`
    : startedAny ? 'Du hast schon erste Schritte in Systemia gemacht. Bleib dran!'
    : 'Deine Station auf der Insel Systemia wartet auf dich!';
  const p2 = openPflicht.length ? `Mach als Nächstes bei „${shortTaskName(TASKS[openPflicht[0]])}“ weiter.`
    : openZusatz.length ? 'Alle Pflichtaufgaben sind erledigt! Probiere noch den Zusatz-Stern ⭐.'
    : 'Alles geschafft! Übermittle oder speichere jetzt dein Ergebnis.';
  const p3 = openPflicht.length ? `Öffne „${shortTaskName(TASKS[openPflicht[0]])}“ und löse die Aufgabe Seite für Seite.`
    : 'Klicke unten auf Senden/Speichern – dein Wissens-Boot wächst weiter!';
  const jumpPg = nextK ? (PAGES.find(x => x.task === nextK) || PAGES[0]) : null;
  return h('section', {class:'hvh-fb'},
    h('div', {class:'hvh-fb-head'}, h('h3', {}, 'Dein persönlicher Rückblick')),
    h('div', {class:'hvh-fb-grid'},
      h('div', {class:'hvh-part strength'}, h('b', {}, '1. Deine Stärke'), h('p', {}, p1)),
      h('div', {class:'hvh-part step'}, h('b', {}, '2. Dein nächster Schritt'), h('p', {}, p2)),
      h('div', {class:'hvh-part mini'}, h('b', {}, '3. Deine Mini-Aufgabe'), h('p', {}, p3),
        jumpPg ? h('div', {}, h('button', {class:'btn small ghost', type:'button', onclick:() => go(jumpPg.id)}, `Zu „${jumpPg.short}“ →`)) : null)));
}
function hubBtn(label){
  if (IN_FRAME){
    return h('button', {class:'btn small ghost', type:'button', onclick:() => { saveState(); window.parent.postMessage({type:'pc00_close', lessonId:LESSON.id}, '*'); }}, label || '🗺️ Lernlandkarte');
  }
  return h('a', {class:'btn small ghost', href:HUB_FILE}, label || '🗺️ Lernlandkarte');
}
function hash(str){ let x = 2166136261; for (let i = 0; i < str.length; i++){ x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(16).toUpperCase().padStart(8, '0'); }
function niveau(def, t){
  if (!t || t.status !== 'erledigt') return 'offen';
  if (def.type === 'zusatz') return 'zusatz';
  let aP = 0, aM = 0;
  Object.values(t.parts || {}).forEach(p => { if (p.max){ aP += p.score || 0; aM += p.max; } });
  const r = aM ? aP / aM : 1;
  return (r >= .85 && (t.solutionCount || 0) === 0) ? 'sicher' : (r >= .6 ? 'gefestigt' : 'mit_unterstuetzung');
}
function buildExport(st){
  const tasks = Object.keys(TASKS).map(k => {
    const def = TASKS[k], t = st.tasks[k] || {status:'offen', parts:{}};
    let score = 0, max = 0;
    Object.values(t.parts || {}).forEach(p => { if (p.max){ score += p.score || 0; max += p.max; } });
    return {id:k, titel:def.title, art:def.type, station:def.station, aufgabenstellung:def.prompt, status:t.status,
      niveau:t.level || 'standard',
      punkte:max ? score : null, punkte_max:max || null, versuche:t.attempts || 0, tipps_geoeffnet:t.hints || 0,
      loesungshilfe_genutzt:t.solutionCount || 0, rate_ereignisse:t.guessCount || 0,
      begonnen:t.firstAt || null, erledigt:t.doneAt || null,
      niveau_automatisch:niveau(def, t), teile:t.parts || {}};
  });
  const s = summary(st), stStars = calcStars(st);
  let aP = 0, aM = 0;
  tasks.filter(t => t.art === 'pflicht').forEach(t => { if (TASKS[t.id].max){ aM += TASKS[t.id].max; aP += t.punkte || 0; } });
  const payload = {
    format:'ki-lernpfad-ergebnis', version:3, starScale:5, lerneinheit_id:LESSON.id, lerneinheit:LESSON.titel,
    schueler:st.student, gestartet:st.startedAt, gespeichert:iso(), fruehere_speicherungen:st.exports || [],
    zusammenfassung:{
      pflicht_erledigt:s.done, pflicht_gesamt:s.total, pflicht_prozent:s.pct,
      zusatz_erledigt:s.zusDone, zusatz_gesamt:s.zusTotal,
      punkte_automatisch:aP, punkte_automatisch_max:aM, punkte_prozent:aM ? Math.min(100, Math.round(aP / aM * 100)) : 0,
      qualitaet_prozent:stStars.qualityPct,
      sterne_gesamt:stStars.stars, sterne_max:5, note:stStars.note,
      niveaus:stStars.levels, rate_warnungen:stStars.guessCount, loesungshilfen:stStars.solutionCount
    },
    aufgaben:tasks
  };
  payload.pruefsumme = hash(JSON.stringify(payload));
  return payload;
}
function fileName(st){
  const clean = s => String(s || '').replace(/[^A-Za-z0-9ÄÖÜäöüß-]/g, '');
  return `${LESSON.prefix}_${clean(st.student.klasse)}_${clean(st.student.vorname)}${clean(st.student.initial)}_${new Date().toISOString().slice(0, 10)}.json`;
}
function downloadResult(st){
  const data = buildExport(st), name = fileName(st);
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const a = h('a', {href:URL.createObjectURL(blob), download:name});
  document.body.append(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  if (st === S){ S.exports.push(iso()); saveState(); }
  return name;
}

function renderPage(pg, main){
  if (pg.id === 'ende'){
    const s = summary(S), st = calcStars(S);
    main.append(pageHead(pg, 'Ergebnis abgeben', 'Speichere oder übermittle deinen Stand und kehre zur Insel Systemia zurück!'));
    main.append(h('div', {class:'stamp-card'},
      h('h3', {style:'font-size:20px'}, st.star1 ? '🏅 Stations-Stempel & Boots-Upgrade freigeschaltet!' : '🏅 Dein Stations-Stempel (noch in Arbeit)'),
      ENH() ? ENH().renderStarBreakdown(st) : h('div', {class:'star-list'},
        h('div', {class:'star-item' + (st.star1 ? ' on' : '')}, st.star1 ? '⭐' : '☆', h('span', {}, `${st.stars}/5 Sterne`)))));
    const box = h('section', {class:'task'});
    box.append(h('div', {class:'row', style:'gap:18px'},
      h('span', {class:'lottie-slot', html:s.pct >= 80 ? SVG_STAR : SVG_CHECK}),
      h('span', {class:'big-num'}, s.pct + ' %'),
      h('p', {}, `${s.done} von ${s.total} Pflichtaufgaben erledigt`, h('br'), `${s.zusDone} von ${s.zusTotal} Zusatzaufgaben ⭐ erledigt.`)));
    const list = h('ul', {class:'result-list'});
    Object.keys(TASKS).forEach(k => {
      const t = S.tasks[k]; const ok = t && t.status === 'erledigt';
      const firstPg = PAGES.find(x => x.task === k) || PAGES[0];
      list.append(h('li', {class:(ok ? 'done ' : '') + (TASKS[k].type === 'zusatz' ? 'star' : '')},
        h('span', {class:'mark'}, ok ? '✓' : (TASKS[k].type === 'zusatz' ? '⭐' : '')),
        h('span', {style:'flex:1'}, TASKS[k].title),
        ok ? null : h('button', {class:'btn small ghost', type:'button', onclick:() => go(firstPg.id)}, 'Öffnen')));
    });
    box.append(list);
    main.append(box, buildHvhFeedback(S));
    const out = h('div', {style:'display:flex;flex-direction:column;gap:14px'});
    const isCloudFrame = IN_FRAME && QP.get('cloud') === '1';
    const saveBtn = h('button', {class:'btn big', type:'button'}, isCloudFrame ? '☁️ Ergebnis an Lehrkraft senden' : '💾 Ergebnis speichern');
    saveBtn.addEventListener('click', () => {
      if (isCloudFrame){
        saveState(); saveBtn.disabled = true;
        const origLbl = saveBtn.textContent; saveBtn.textContent = '⏳ Wird gesendet…';
        let done = false, timer = null;
        const finish = (ok, errMsg) => {
          if (done) return; done = true; clearTimeout(timer); window.removeEventListener('message', onRes);
          saveBtn.disabled = false; saveBtn.textContent = origLbl; out.innerHTML = '';
          if (ok) out.append(h('div', {class:'save-ok'}, h('b', {}, 'Erfolgreich übermittelt! ✓ '), 'Dein Stand ist bei deiner Lehrkraft angekommen.'));
          else out.append(h('div', {style:'background:#fde8e6;border:1.5px solid #e5a39c;border-radius:var(--r);padding:14px 18px'},
            h('b', {}, '⚠️ Senden fehlgeschlagen: '), `${errMsg || 'Verbindungsfehler'}.`));
        };
        const onRes = ev => { if (ev.data && ev.data.type === 'pc00_submit_result' && ev.data.lessonId === LESSON.id) finish(!!ev.data.ok, ev.data.error); };
        window.addEventListener('message', onRes);
        timer = setTimeout(() => finish(false, 'Zeitüberschreitung'), 12000);
        window.parent.postMessage({type:'pc00_submit', lessonId:LESSON.id, key:KEY, rawState:S, exportData:buildExport(S)}, '*');
      } else {
        const name = downloadResult(S);
        out.innerHTML = '';
        out.append(h('div', {class:'save-ok'}, h('b', {}, 'Gespeichert! ✓ '), `Die Datei „${name}“ liegt in Downloads.`));
      }
    });
    main.append(h('div', {class:'row'}, saveBtn, hubBtn('🗺️ Zurück zur Lernlandkarte')), out, pager(pg));
    return;
  }

  main.append(pageHead(pg, pg.title, pg.intro));

  if (pg.info){
    if (CTX && CTX.earnedKap0 && DEF.bridgeText){
      main.append(h('div', {class:'bridge-banner'}, h('span', {style:'font-size:24px'}, '⛵'), h('p', {}, DEF.bridgeText)));
    }
    if (pg.terms && pg.terms.length) main.append(wordHelp(pg.terms));
    if (pg.cards && pg.cards.length){
      main.append(h('div', {class:'info-grid'}, pg.cards.map(c =>
        h('div', {class:'info-card'}, h('span', {class:'i'}, c.i), h('b', {}, c.t), h('span', {}, c.d)))));
    }
    if (pg.merke) main.append(merkeBox(pg.merke.title, pg.merke.sentences));
    main.append(pager(pg));
    return;
  }

  const box = taskBlock(pg.task, pg.part, pg.zusatz ? 'Zusatz ⭐' : 'Aufgabe', pg.prompt || TASKS[pg.task].prompt);
  const bodySlot = h('div', {style:'display:flex;flex-direction:column;gap:18px'});
  const hasLevelSwitch = !!(pg.buckets || pg.segments || pg.options || pg.opts || pg.min != null || pg.simKey);

  function renderTaskBody(lvOverride){
    bodySlot.innerHTML = '';
    const tObj = T(pg.task), pObj = P(pg.task, pg.part);
    const level = lvOverride || (ENH() ? ENH().getTaskLevel(tObj, pObj) : 'standard');
    const onSwitchLevel = newLv => {
      if (ENH()) ENH().setTaskLevel(tObj, pObj, newLv);
      touch(pg.task); saveState();
      renderPageWithNewLevel(newLv);
    };
    const common = { level, onSwitchLevel };
    if (pg.buckets){
      bodySlot.append(sortTask(pg.task, pg.part, Object.assign({buckets:pg.buckets, cards:pg.cards, tips:pg.tips}, common)));
    } else if (pg.segments){
      bodySlot.append(gapTask(pg.task, pg.part, Object.assign({segments:pg.segments, bank:pg.bank, tips:pg.tips}, common)));
    } else if (pg.options){
      bodySlot.append(mcTask(pg.task, pg.part, Object.assign({q:pg.q, options:pg.options, correct:pg.correct, good:pg.good, bad:pg.bad}, common)));
    } else if (pg.opts){
      bodySlot.append(checkList(pg.task, pg.part, Object.assign({opts:pg.opts, tips:pg.tips}, common)));
    } else if (pg.items){
      bodySlot.append(rateTask(pg.task, pg.part, {items:pg.items}));
    } else if (pg.min != null){
      bodySlot.append(textTask(pg.task, pg.part, {min:pg.min, starters:pg.starters, tips:pg.tips}));
    } else if (pg.simKey){
      const makeFn = SIMULATORS[pg.simKey];
      const stepList = SIMULATORS[pg.simKey + 'Steps'];
      bodySlot.append(stepsTask(pg.task, pg.part, Object.assign({make:makeFn, steps:() => stepList}, common)));
    }
  }

  let levelBarEl = null;
  function renderPageWithNewLevel(newLv){
    const tObj = T(pg.task), pObj = P(pg.task, pg.part);
    if (ENH()) ENH().setTaskLevel(tObj, pObj, newLv);
    if (levelBarEl && levelBarEl.parentElement) levelBarEl.remove();
    if (hasLevelSwitch && ENH()){
      levelBarEl = ENH().mountLevelBar(box, {
        level: newLv,
        done: isSolvedInLevel(pObj, newLv),
        onChange: lv => {
          ENH().setTaskLevel(tObj, pObj, lv);
          touch(pg.task); saveState();
          renderPageWithNewLevel(lv);
        },
        onUpgrade: nextLv => {
          ENH().setTaskLevel(tObj, pObj, nextLv);
          saveState();
          renderPageWithNewLevel(nextLv);
        }
      });
    }
    renderTaskBody(newLv);
  }

  box.append(bodySlot);
  if (hasLevelSwitch && ENH()){
    const tObj = T(pg.task), pObj = P(pg.task, pg.part);
    const initLv = ENH().getTaskLevel(tObj, pObj);
    levelBarEl = ENH().mountLevelBar(box, {
      level: initLv,
      done: isSolvedInLevel(pObj, initLv),
      onChange: lv => {
        ENH().setTaskLevel(tObj, pObj, lv);
        touch(pg.task); saveState();
        renderPageWithNewLevel(lv);
      },
      onUpgrade: nextLv => {
        ENH().setTaskLevel(tObj, pObj, nextLv);
        saveState();
        renderPageWithNewLevel(nextLv);
      }
    });
  }
  renderTaskBody();
  main.append(box);
  if (pg.merke) main.append(merkeBox(pg.merke.title, pg.merke.sentences));
  main.append(pager(pg));
}

function pageState(pg){
  if (pg.info) return S.infoSeen && S.infoSeen[pg.id] ? 'done' : 'open';
  if (!pg.task) return 'open';
  const t = S.tasks[pg.task];
  if (!t) return 'open';
  if (pg.part){
    const p = t.parts && t.parts[pg.part];
    if (p && p.done) return 'done';
    if (t.status !== 'offen') return 'started';
    return 'open';
  }
  return t.status === 'erledigt' ? 'done' : t.status === 'begonnen' ? 'started' : 'open';
}
function refreshNav(){
  if (!S || !S.student) return;
  document.querySelectorAll('.nav-item[data-id]').forEach(b => {
    const pg = PAGES.find(x => x.id === b.dataset.id);
    if (pg) b.dataset.state = pageState(pg);
  });
  document.querySelectorAll('[data-badge]').forEach(b => {
    const id = b.dataset.badge, part = b.dataset.part, t = S.tasks[id];
    let st = 'offen';
    if (t){
      if (part && t.parts && t.parts[part] && t.parts[part].done) st = 'erledigt';
      else if (t.status === 'erledigt') st = 'erledigt';
      else if (t.status === 'begonnen') st = 'begonnen';
    }
    b.dataset.s = st; b.textContent = st === 'erledigt' ? '✓ erledigt' : st === 'begonnen' ? 'begonnen' : 'offen';
  });
  const s = summary(S), st = calcStars(S);
  const bar = $('#bar'); if (bar){ bar.style.width = s.pct + '%'; if (bar.parentElement) bar.parentElement.setAttribute('aria-valuenow', String(s.pct)); }
  const lbl = $('#bar-lbl'); if (lbl) lbl.textContent = `${s.done} von ${s.total} Pflichtaufgaben`;
  const zl = $('#bar-zus'); if (zl) zl.textContent = s.zusDone ? `⭐ ${s.zusDone} Zusatz` : '';
  const sp = $('#stars-pill');
  if (sp){
    const sc = st.stars != null ? st.stars : st.count;
    sp.textContent = `${'⭐'.repeat(sc)}${'☆'.repeat(5 - sc)} (${sc}/5${st.note ? ' · Note ' + st.note : ''})`;
  }
}
function go(id){
  ladders = [];
  const pg = PAGES.find(x => x.id === id) || PAGES[0];
  S.current = pg.id; lastProgress = Date.now(); nudged = false;
  if (pg.info){ S.infoSeen = S.infoSeen || {}; S.infoSeen[pg.id] = true; }
  saveState();
  const main = $('#main'); main.innerHTML = '';
  renderPage(pg, main);
  document.querySelectorAll('.nav-item').forEach(b => {
    const on = b.dataset.id === pg.id;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  animIn(main.querySelectorAll('.st-head, .bridge-banner, .glossary, .info-grid > div, .task, .stamp-card, .hvh-fb, .merke, .pager'));
  refreshNav();
  window.scrollTo({top:0, behavior:reduced() ? 'auto' : 'smooth'});
}
function shell(){
  document.body.dataset.route = String(DEF.route || 3);
  const app = $('#app'); app.innerHTML = '';
  const nav = h('nav', {class:'nav', 'aria-label':'Seiten'});
  let lastGroup = '';
  PAGES.forEach(pg => {
    if (pg.group && pg.group !== lastGroup){ nav.append(h('div', {class:'nav-sep'}, pg.group)); lastGroup = pg.group; }
    nav.append(h('button', {class:'nav-item' + (pg.zusatz ? ' zusatz' : ''), type:'button', 'data-id':pg.id, onclick:() => go(pg.id)},
      h('span', {class:'nav-num'}, pg.n), h('span', {class:'nav-label'}, pg.short)));
  });
  app.append(
    h('header', {class:'top'},
      hubBtn('🗺️ Karte'),
      h('div', {class:'brand'}, h('b', {}, LESSON.id), h('span', {}, LESSON.shortTitle)),
      h('div', {class:'progress'}, h('div', {class:'progress-label'}, h('span', {id:'bar-lbl'}), h('span', {id:'bar-zus'})),
        h('div', {class:'bar', role:'progressbar', 'aria-label':'Pflichtaufgaben-Fortschritt', 'aria-valuemin':'0', 'aria-valuemax':'100', 'aria-valuenow':'0'}, h('i', {id:'bar'}))),
      h('span', {class:'stars-pill', id:'stars-pill'}),
      h('span', {class:'who'}, h('strong', {}, `${S.student.vorname} ${S.student.initial}.`), ` · ${S.student.klasse}`),
      h('button', {class:'btn small', type:'button', onclick:() => go('ende')}, 'Abgeben')),
    h('div', {class:'shell'}, nav, h('main', {id:'main', tabindex:'-1'})));
  go(QP.get('page') || S.current || PAGES[0].id);
  if (!IN_FRAME || hasTaskProg(S)) notifyHub();
  else { try { window.parent.postMessage({type:'pc00_ready', lessonId:LESSON.id}, '*'); } catch(e){} }
}
function sameStudent(a, b){
  return a && b && String(a.klasse).toLowerCase() === String(b.klasse).toLowerCase()
    && String(a.vorname).toLowerCase() === String(b.vorname).toLowerCase()
    && String(a.initial).toUpperCase() === String(b.initial).toUpperCase();
}
window.addEventListener('message', ev => {
  const d = ev.data;
  if (!d || d.lessonId !== LESSON.id) return;
  if (d.type === 'pc00_hydrate' && d.rawState && d.rawState.student){
    const inc = normState(d.rawState);
    const incT = inc.lastSavedAt ? new Date(inc.lastSavedAt).getTime() : 0;
    const curT = S && S.lastSavedAt ? new Date(S.lastSavedAt).getTime() : 0;
    const upgradeEmpty = S && sameStudent(S.student, inc.student) && !hasTaskProg(S) && hasTaskProg(inc);
    if (!S || !sameStudent(S.student, inc.student) || upgradeEmpty || incT > curT){
      if (S && S.student && !sameStudent(S.student, inc.student)) archive(S);
      S = inc;
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){}
      shell();
    }
  } else if (d.type === 'pc00_goto' && d.page && S){ go(d.page); }
});

function startScreen(){
  const prev = loadState(), hs = hubStudent();
  if (hs){
    if (prev && sameStudent(prev.student, hs)){ S = prev; shell(); return; }
    if (prev && prev.student) archive(prev);
    S = freshState(hs); if (!IN_FRAME) saveState(); shell(); return;
  }
  const app = $('#app'); app.innerHTML = '';
  const box = h('div', {class:'start'});
  box.append(h('div', {class:'start-head'}, h('span', {class:'lottie-slot', html:SVG_STAR}),
    h('h1', {}, h('small', {}, `Informatik · Kapitel ${LESSON.id}`), LESSON.shortTitle)),
    h('p', {}, LESSON.startText));
  const klassePicker = CLS() ? CLS().buildKlasseField('klasse', '') : null;
  const fK = klassePicker ? null : h('input', {id:'klasse', placeholder:'z. B. 5b', maxlength:'6', autocomplete:'off'});
  const fV = h('input', {id:'vorname', placeholder:'z. B. Lisa', maxlength:'30', autocomplete:'off'});
  const fI = h('input', {id:'initial', placeholder:'z. B. M', maxlength:'2', autocomplete:'off'});
  const err = h('p', {class:'msg bad'});
  const form = h('form', {style:'display:flex;flex-direction:column;gap:16px'},
    h('div', {class:'fields'},
      h('label', {class:'field', for:'klasse'}, 'Klasse', klassePicker ? klassePicker.el : fK),
      h('label', {class:'field', for:'vorname'}, 'Vorname', fV),
      h('label', {class:'field', for:'initial'}, '1. Buchstabe Nachname', fI)),
    err, h('div', {class:'row'}, h('button', {class:'btn big', type:'submit'}, 'Los geht’s →')));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const rawK = klassePicker ? klassePicker.getValue() : fK.value;
    const k = CLS() ? CLS().normalizeKlasse(rawK) : rawK.trim();
    const v = fV.value.trim(), i = fI.value.trim().replace('.', '').toUpperCase();
    if (!k || !v || !i){ err.textContent = 'Bitte wähle deine Klasse und fülle Vorname sowie Initial aus.'; return; }
    S = freshState({klasse:k, vorname:v, initial:i}); saveState(); shell();
  });
  box.append(form); app.append(box);
}
startScreen();
}

function safeJson(obj){
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function serializeSimulators(){
  const out = [];
  for (const k of Object.keys(SIMULATORS)){
    const v = SIMULATORS[k];
    if (typeof v === 'function'){
      out.push(JSON.stringify(k) + ':' + v.toString());
    } else if (Array.isArray(v)){
      const items = v.map(st => '{' + [
        'short:' + safeJson(st.short),
        'text:' + safeJson(st.text),
        'tips:' + safeJson(st.tips || []),
        st.test ? 'test:' + st.test.toString() : '',
        st.hl ? 'hl:' + st.hl.toString() : '',
        st.solve ? 'solve:' + st.solve.toString() : ''
      ].filter(Boolean).join(',') + '}');
      out.push(JSON.stringify(k) + ':[' + items.join(',') + ']');
    }
  }
  return '{' + out.join(',') + '}';
}

window.KAP1_BUILD_LESSON = function(id, ctx){
  const def = DEFS[id];
  if (!def) return null;
  const safeTitle = String(def.titel).replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' +
    safeTitle + '</title>\n' +
    '<link rel="stylesheet" href="assets/fonts/fonts.css">\n' +
    '<style>' + KAP1_CSS + '</style>\n</head>\n<body>\n' +
    '<a class="skip-link" href="#main">Zum Inhalt springen</a>\n<div id="app"></div>\n<div class="toast" id="toast" role="status" aria-live="polite"></div>\n' +
    '<script src="assets/vendor/gsap.min.js"><\/script>\n' +
    '<script src="assets/lernpfad_enhance.js"><\/script>\n' +
    '<script>\n(function(){\n' +
    'const h = function(tag, attrs, ...kids){ const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})){ if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v; else if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v); else if (v === true) e.setAttribute(k, ""); else if (v !== false && v != null) e.setAttribute(k, v); } for (const c of kids.flat()){ if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); } return e; };\n' +
    'const SIMULATORS = ' + serializeSimulators() + ';\n' +
    'const DEF = ' + safeJson(def) + ';\n' +
    'const CTX = ' + safeJson(ctx || {}) + ';\n' +
    '(' + kap1Runtime.toString() + ')(DEF, CTX);\n' +
    '})();\n<\/script>\n</body>\n</html>';
};
})();
