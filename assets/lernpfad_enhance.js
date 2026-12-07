// Gemeinsame Erweiterung für Informatik-Lernreise (Hub, Kapitel 0 & Kapitel 1)
// Enthält: 1-5-Sterne-/Noten-Logik, 3-Stufen-Differenzierung (Einsteiger/Standard/Profi),
// 26 Freitext->Lückentext-Varianten, Feedback-Box unter Aufgaben, Anti-Guessing-Schutz & Klassen 5a-6f.
(function (root) {
  'use strict';

  var DEFAULT_CLASSES = ['5a', '5b', '5c', '5d', '5e', '5f', '6a', '6b', '6c', '6d', '6e', '6f'];

  function getClasses() {
    var cfg = root.PC00_CONFIG;
    if (cfg && Array.isArray(cfg.classes) && cfg.classes.length) {
      return cfg.classes.map(function (c) { return normalizeKlasse(c); }).filter(Boolean);
    }
    return DEFAULT_CLASSES.slice();
  }

  function normalizeKlasse(val) {
    return String(val || '')
      .replace(/klasse/gi, '')
      .replace(/[\s.]+/g, '')
      .trim()
      .toLowerCase();
  }

  function buildKlasseField(id, initialVal) {
    var classes = getClasses();
    var normInit = normalizeKlasse(initialVal);
    var inList = normInit && classes.indexOf(normInit) >= 0;

    var wrap = document.createElement('div');
    wrap.className = 'klasse-picker';

    var sel = document.createElement('select');
    sel.id = id;
    sel.className = 'klasse-select';
    var opt0 = document.createElement('option');
    opt0.value = '';
    opt0.textContent = 'Bitte Klasse wählen …';
    sel.appendChild(opt0);

    classes.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c;
      o.textContent = 'Klasse ' + c.toUpperCase();
      sel.appendChild(o);
    });

    var optOther = document.createElement('option');
    optOther.value = '__other__';
    optOther.textContent = 'Andere Klasse …';
    sel.appendChild(optOther);

    var custom = document.createElement('input');
    custom.type = 'text';
    custom.id = id + '-custom';
    custom.className = 'klasse-custom';
    custom.placeholder = 'z. B. 5g';
    custom.maxLength = 6;
    custom.autocomplete = 'off';
    custom.setAttribute('aria-label', 'Eigene Klasse eingeben');

    if (inList) {
      sel.value = normInit;
      custom.hidden = true;
    } else if (normInit) {
      sel.value = '__other__';
      custom.value = normInit;
      custom.hidden = false;
    } else {
      sel.value = '';
      custom.hidden = true;
    }

    sel.addEventListener('change', function () {
      if (sel.value === '__other__') {
        custom.hidden = false;
        custom.focus();
      } else {
        custom.hidden = true;
      }
    });

    wrap.appendChild(sel);
    wrap.appendChild(custom);

    return {
      el: wrap,
      selectEl: sel,
      customEl: custom,
      getValue: function () {
        if (sel.value === '__other__') return normalizeKlasse(custom.value);
        return normalizeKlasse(sel.value);
      },
      setValue: function (v) {
        var nv = normalizeKlasse(v);
        if (!nv) {
          sel.value = '';
          custom.value = '';
          custom.hidden = true;
        } else if (classes.indexOf(nv) >= 0) {
          sel.value = nv;
          custom.hidden = true;
        } else {
          sel.value = '__other__';
          custom.value = nv;
          custom.hidden = false;
        }
      }
    };
  }

  /* ================= 1-5 Sterne & Schulnoten 1-5 ================= */
  var GRADE_LABELS = {
    1: 'Sehr gut',
    2: 'Gut',
    3: 'Befriedigend',
    4: 'Ausreichend',
    5: 'Im Aufbau'
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function noteLabel(note) {
    return GRADE_LABELS[note] || 'Offen';
  }

  function starString(stars, max) {
    var m = max || 5;
    var s = clamp(Math.round(Number(stars || 0)), 0, m);
    var out = '';
    for (var i = 0; i < m; i++) out += i < s ? '★' : '☆';
    return out;
  }

  function starsToNote(stars) {
    var s = Number(stars || 0);
    if (s <= 0) return null;
    return clamp(6 - Math.round(s), 1, 5);
  }

  function migrateLegacyStars(oldStars, pctAuto) {
    var s = Number(oldStars || 0);
    var p = Number(pctAuto || 0);
    if (s <= 0) return 0;
    if (s >= 3) return p >= 90 ? 5 : 4;
    if (s === 2) return p >= 80 ? 4 : 3;
    return p >= 65 ? 3 : 2;
  }

  function inferTaskAccuracy(taskDef, tObj) {
    if (!tObj) return 0;
    var parts = tObj.parts || {};
    var aP = 0, aM = 0;
    Object.keys(parts).forEach(function (k) {
      var p = parts[k];
      if (p && Number(p.max) > 0) {
        aM += Number(p.max);
        aP += clamp(Number(p.score || 0), 0, Number(p.max));
      }
    });
    if (aM > 0) return clamp(Math.round((aP / aM) * 100), 0, 100);

    // Aufgaben ohne numerisches max (z. B. Diagnosebogen / reine Textaufgabe)
    var hasTextPart = parts.text && parts.text.done;
    if (hasTextPart) {
      var words = Number(parts.text.words || 0);
      var kw = Number(parts.text.keywordsMatched || 0);
      if (words >= 16 && kw >= 2) return 96;
      if (words >= 10) return 86;
      return 75;
    }
    return tObj.status === 'erledigt' ? 90 : 0;
  }

  function normalizeLevel(lv) {
    if (lv === 'einsteiger' || lv === 'standard' || lv === 'profi') return lv;
    return 'standard';
  }

  function calcStationRating(raw, stationTasks) {
    var list = Array.isArray(stationTasks) ? stationTasks : [];
    var pflicht = list.filter(function (t) { return t.type === 'pflicht'; });
    var zusatz = list.filter(function (t) { return t.type === 'zusatz'; });

    if (!raw || !raw.tasks) {
      return {
        stars: 0, maxStars: 5, note: null, gradeLabel: 'Offen',
        qualityPct: 0, accPct: 0, pctAuto: 0,
        star1: false, star2: false, star3: false,
        done: 0, total: pflicht.length, pct: 0,
        zusDone: 0, zusTotal: zusatz.length,
        levels: { einsteiger: 0, standard: 0, profi: 0 },
        dominantLevel: 'standard',
        guessCount: 0, solutionCount: 0, hintsCount: 0
      };
    }

    var tasks = raw.tasks || {};
    var done = 0;
    var started = false;
    var zusDone = 0;
    var levels = { einsteiger: 0, standard: 0, profi: 0 };
    var totalWeight = 0;
    var weightedAcc = 0;
    var weightedLevelScore = 0;
    var aP = 0, aM = 0;
    var solutionCount = 0;
    var guessCount = 0;
    var hintsCount = 0;

    pflicht.forEach(function (def) {
      var t = tasks[def.id];
      if (!t) return;
      if (t.status && t.status !== 'offen') started = true;
      solutionCount += Number(t.solutionCount || 0);
      hintsCount += Number(t.hints || 0);

      var parts = t.parts || {};
      var partGuesses = 0;
      Object.keys(parts).forEach(function (pk) {
        var pr = parts[pk];
        if (!pr) return;
        partGuesses += Number(pr.guessCount || 0);
        if (Number(pr.max) > 0) {
          aM += Number(pr.max);
          aP += clamp(Number(pr.score || 0), 0, Number(pr.max));
        }
      });
      guessCount += Math.max(Number(t.guessCount || 0), partGuesses);

      if (t.status === 'erledigt') {
        done++;
        var partSolvedLevels = Object.keys(parts).map(function (pk) {
          return parts[pk] && parts[pk].solvedLevel ? normalizeLevel(parts[pk].solvedLevel) : null;
        }).filter(Boolean);
        var lvRank = { einsteiger: 0, standard: 1, profi: 2 };
        var lv = partSolvedLevels.length
          ? partSolvedLevels.reduce(function (minLv, curLv) { return lvRank[curLv] < lvRank[minLv] ? curLv : minLv; }, partSolvedLevels[0])
          : normalizeLevel(t.solvedLevel || t.level);
        levels[lv]++;
        var acc = inferTaskAccuracy(def, t);
        var w = Math.max(2, Number(def.max || 4));
        var lvScore;
        if (lv === 'einsteiger') {
          lvScore = Math.min(74, 38 + 0.36 * acc);
        } else if (lv === 'profi') {
          lvScore = Math.min(100, 25 + 0.75 * acc + (acc >= 80 ? 5 : 0));
        } else {
          lvScore = Math.min(93, 22 + 0.71 * acc);
        }
        totalWeight += w;
        weightedAcc += acc * w;
        weightedLevelScore += lvScore * w;
      }
    });

    zusatz.forEach(function (def) {
      var t = tasks[def.id];
      if (!t) return;
      if (t.status && t.status !== 'offen') started = true;
      solutionCount += Number(t.solutionCount || 0);
      hintsCount += Number(t.hints || 0);
      var zParts = t.parts || {};
      var zPartGuesses = 0;
      Object.keys(zParts).forEach(function (pk) {
        if (zParts[pk]) zPartGuesses += Number(zParts[pk].guessCount || 0);
      });
      guessCount += Math.max(Number(t.guessCount || 0), zPartGuesses);
      if (t.status === 'erledigt') {
        zusDone++;
        var lv = normalizeLevel(t.level);
        levels[lv]++;
      }
    });

    var pctAuto = aM ? clamp(Math.round((aP / aM) * 100), 0, 100) : (done > 0 ? 100 : 0);
    var accPct = totalWeight > 0 ? Math.round(weightedAcc / totalWeight) : pctAuto;
    var baseQuality = totalWeight > 0 ? (weightedLevelScore / totalWeight) : 0;

    // Abzüge: Tipps kosten 0 Punkte (Lernen fördern!), Lösungshilfe & Rate-Klicken kosten Punkte
    var solPenalty = Math.min(25, solutionCount * 8);
    var guessPenalty = Math.min(20, guessCount * 4);
    var zusBonus = zusDone > 0 ? 6 : 0;

    var allDone = pflicht.length > 0 && done === pflicht.length;
    var completionRatio = pflicht.length > 0 ? (done / pflicht.length) : 0;

    var qualityPct = 0;
    if (done > 0) {
      var adjusted = clamp(baseQuality - solPenalty - guessPenalty + (allDone ? zusBonus : 0), 15, 100);
      qualityPct = Math.round(allDone ? adjusted : adjusted * completionRatio);
    }

    var totalLevelTasks = levels.einsteiger + levels.standard + levels.profi;
    var allEinsteiger = totalLevelTasks > 0 && levels.einsteiger === totalLevelTasks;

    var stars = 0;
    if (!started && done === 0 && zusDone === 0) {
      stars = 0;
    } else if (!allDone) {
      if (done === 0) stars = 1;
      else if (qualityPct >= 55) stars = 3;
      else if (qualityPct >= 30) stars = 2;
      else stars = 1;
    } else {
      if (qualityPct >= 90 && solutionCount === 0 && !allEinsteiger) {
        stars = 5;
      } else if (qualityPct >= 75 && !allEinsteiger) {
        stars = 4;
      } else if (qualityPct >= 60) {
        stars = 3;
      } else if (qualityPct >= 42) {
        stars = 2;
      } else {
        stars = 1;
      }
    }

    var dominantLevel = 'standard';
    if (levels.profi >= levels.standard && levels.profi > levels.einsteiger && levels.profi > 0) {
      dominantLevel = 'profi';
    } else if (levels.einsteiger > levels.standard && levels.einsteiger >= levels.profi) {
      dominantLevel = 'einsteiger';
    }

    var note = starsToNote(stars);
    return {
      stars: stars,
      maxStars: 5,
      note: note,
      gradeLabel: note ? noteLabel(note) : 'Offen',
      qualityPct: qualityPct,
      accPct: accPct,
      pctAuto: pctAuto,
      star1: allDone,
      star2: allDone && qualityPct >= 75,
      star3: zusDone > 0,
      done: done,
      total: pflicht.length,
      pct: pflicht.length ? Math.round((done / pflicht.length) * 100) : 0,
      zusDone: zusDone,
      zusTotal: zusatz.length,
      levels: levels,
      dominantLevel: dominantLevel,
      guessCount: guessCount,
      solutionCount: solutionCount,
      hintsCount: hintsCount
    };
  }

  /* ================= 26 Freitext-Aufgaben: Einsteiger-Lückentext + Standard/Profi ================= */
  var DIFF_TEXTS = {
    '0.1:a1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze den kurzen Text zu den Alltagsgeräten.',
        segments: [
          'Ein ', { gap: 'Smartphone' }, ' passt in die Hosentasche und man steuert es mit dem Finger. ',
          'Einen ', { gap: 'Laptop' }, ' kann man zuklappen und mitnehmen. ',
          'Mit einem ', { gap: 'Kopfhörer' }, ' höre ich Ton allein, ohne andere zu stören.'
        ],
        bank: ['Smartphone', 'Laptop', 'Kopfhörer', 'Drucker']
      },
      keywords: ['Smartphone', 'Laptop', 'Kopfhörer', 'Touchscreen', 'unterwegs'],
      profiPrompt: 'Vergleiche ein Gerät aus dem Alltag (z. B. Smartphone) mit dem PC im Computerraum: Was ist gleich, was ist anders?',
      profiMin: 16
    },
    '0.1:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Begründung für zwei wichtige Raumregeln.',
        segments: [
          'Essen und Trinken sind am PC verboten, weil ', { gap: 'Flüssigkeit' }, ' und Krümel die Elektronik zerstören können. ',
          'Man darf keine Kabel ziehen, damit der ', { gap: 'Computer' }, ' weiter funktioniert. ',
          'Schultaschen gehören unter den Tisch, damit niemand darüber ', { gap: 'stolpert' }, '.'
        ],
        bank: ['Flüssigkeit', 'Computer', 'stolpert', 'Musik']
      },
      keywords: ['Elektronik', 'Kabel', 'Tasche', 'Kurzschluss', 'Sicherheit'],
      profiPrompt: 'Wähle zwei Raumregeln und erkläre die genaue technische oder gesundheitliche Folge, wenn man sie bricht.',
      profiMin: 18
    },
    '0.1:e1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze das Geräte-Rätsel!',
        segments: [
          'Ich habe viele Tasten mit ', { gap: 'Buchstaben' }, ' und Zahlen. ',
          'Mit mir machst du eine ', { gap: 'Eingabe' }, ' in den Computer. ',
          'Lösung: ', { gap: 'Tastatur' }, '.'
        ],
        bank: ['Buchstaben', 'Eingabe', 'Tastatur', 'Bildschirm']
      },
      keywords: ['Eingabe', 'Ausgabe', 'Verarbeitung', 'Lösung'],
      profiPrompt: 'Schreibe ein kniffliges Rätsel mit 3 Hinweisen, ohne das Gerät direkt beim Namen zu nennen, und gib die Lösung in Klammern an.',
      profiMin: 14
    },
    '0.2:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze den Vergleich zwischen Freihand-Stift und Formen-Werkzeug.',
        segments: [
          'Mit dem Freihand-Stift wird ein Kreis oft ', { gap: 'wackelig' }, '. ',
          'Mit dem ', { gap: 'Formen' }, '-Werkzeug werden Linien gerade und Kreise schön ', { gap: 'rund' }, '. ',
          'Der Eimer füllt geschlossene Flächen mit ', { gap: 'Farbe' }, '.'
        ],
        bank: ['wackelig', 'Formen', 'rund', 'Farbe', 'Lautstärke']
      },
      keywords: ['Freihand', 'Formen', 'Kreis', 'Linie', 'genau'],
      profiPrompt: 'Erkläre genau, wann du den Freihand-Stift bevorzugst und wann das Formen-Werkzeug deutlich überlegen ist.',
      profiMin: 18
    },
    '0.2:e1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Halte deine Erfahrung beim 10-Finger-Tippen fest.',
        segments: [
          'Ohne Hinschauen habe ich die ', { gap: 'Grundreihe' }, ' geübt. ',
          'Die ', { gap: 'Leertaste' }, ' drückt man mit dem Daumen. ',
          'Mit etwas ', { gap: 'Übung' }, ' werden meine Finger immer schneller.'
        ],
        bank: ['Grundreihe', 'Leertaste', 'Übung', 'Mausrad']
      },
      keywords: ['Grundreihe', 'Finger', 'Blind', 'Übung', 'Tasten'],
      profiPrompt: 'Nenne 2 konkrete Tasten, die dir ohne Hinschauen leicht oder schwer fielen, und erkläre eine Merkstrategie.',
      profiMin: 16
    },
    '0.3:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Vorteile von Ordnern und guten Dateinamen.',
        segments: [
          'Wenn ich Dateien in ', { gap: 'Ordnern' }, ' ablege, finde ich alles schnell wieder. ',
          'Ein guter ', { gap: 'Dateiname' }, ' verrät sofort, was in der Datei steckt. ',
          'Ohne Ordnung entsteht auf dem PC schnell ', { gap: 'Chaos' }, '.'
        ],
        bank: ['Ordnern', 'Dateiname', 'Chaos', 'Batterie']
      },
      keywords: ['Ordner', 'Dateiname', 'Ordnung', 'finden', 'Thema'],
      profiPrompt: 'Gib ein schlechtes Beispiel für einen Dateinamen („Unbenannt1“) und zeige, wie ein professioneller Name + Ordnerpfad aussieht.',
      profiMin: 18
    },
    '0.3:e2:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze den Vergleich zwischen Übung und echtem Computer.',
        segments: [
          'Am echten Computer liegt die ', { gap: 'Zwischenablage' }, ' unsichtbar im Speicher. ',
          'Mit Strg+C kann ich eine Datei ', { gap: 'kopieren' }, ' und mit Strg+V wieder ', { gap: 'einfügen' }, '.'
        ],
        bank: ['Zwischenablage', 'kopieren', 'einfügen', 'löschen']
      },
      keywords: ['Zwischenablage', 'kopieren', 'einfügen', 'Explorer', 'ausschneiden'],
      profiPrompt: 'Erkläre den Unterschied zwischen Kopieren (Strg+C) und Ausschneiden (Strg+X) an einer echten Datei auf deinem PC.',
      profiMin: 16
    },
    '0.4:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die wichtigsten Regeln zur Textgestaltung.',
        segments: [
          'Formatierungen wie ', { gap: 'fett' }, ' oder eine größere Überschrift helfen beim Lesen. ',
          'Zu viele bunte ', { gap: 'Farben' }, ' machen einen Text unruhig. ',
          'Im Internet gibt man seine genaue ', { gap: 'Adresse' }, ' aus Datenschutz nicht an.'
        ],
        bank: ['fett', 'Farben', 'Adresse', 'Passwort']
      },
      keywords: ['Überschrift', 'Farben', 'Datenschutz', 'lesbar', 'Formatierung'],
      profiPrompt: 'Begründe 2 typografische Regeln für Übersichtlichkeit und erkläre, welche Daten im Steckbrief aus Datenschutzgründen fehlen müssen.',
      profiMin: 20
    },
    '0.4:e1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Plane deinen eigenen Steckbrief als Lückentext.',
        segments: [
          'In meinem Steckbrief steht oben eine große ', { gap: 'Überschrift' }, '. ',
          'Darunter nenne ich meinen ', { gap: 'Vornamen' }, ' und meine Hobbys. ',
          'Wichtige Wörter hebe ich ', { gap: 'fett' }, ' hervor, bleibe aber bei höchstens zwei Farben.'
        ],
        bank: ['Überschrift', 'Vornamen', 'fett', 'Telefonnummer']
      },
      keywords: ['Überschrift', 'Vorname', 'Hobby', 'fett', 'Farbe'],
      profiPrompt: 'Entwirf deinen vollständigen Steckbrief (Überschrift, 3 Infos, Stil-Plan) ohne private Kontaktdaten preiszugeben.',
      profiMin: 18
    },
    '0.5:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Regeln für den Internet-Check.',
        segments: [
          'Der erste Treffer bei einer Suchmaschine ist oft bezahlte ', { gap: 'Werbung' }, '. ',
          'Ob eine Seite vertrauenswürdig ist, prüfe ich zuerst im ', { gap: 'Impressum' }, '. ',
          'Bei Fakten schaue ich nach einem ', { gap: 'Datum' }, ' und einer echten Quelle.'
        ],
        bank: ['Werbung', 'Impressum', 'Datum', 'Emoji']
      },
      keywords: ['Werbung', 'Anzeige', 'Impressum', 'Quelle', 'Autor'],
      profiPrompt: 'Nenne 3 konkrete Warnsignale für unsichere Webseiten oder Fake News und erkläre, wie du sie entlarvst.',
      profiMin: 20
    },
    '0.5:e1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Hilf Selim beim Prüfen seiner Ergebnisse.',
        segments: [
          'Lieber Selim, klicke nicht blind auf den ersten Treffer mit dem Wort ', { gap: 'Anzeige' }, '. ',
          'Schau in das ', { gap: 'Impressum' }, ', wer die Seite gemacht hat. ',
          'Vergleiche jede Information immer mit einer ', { gap: 'zweiten' }, ' verlässlichen Seite!'
        ],
        bank: ['Anzeige', 'Impressum', 'zweiten', 'geheimen']
      },
      keywords: ['Anzeige', 'Impressum', 'vergleichen', 'Quelle', 'Webchecker'],
      profiPrompt: 'Formuliere für Selim eine kurze Checkliste aus 3 Prüfschritten vor der Verwendung einer Internet-Info für ein Referat.',
      profiMin: 18
    },
    '0.6:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Tipps für Hannas Präsentation.',
        segments: [
          'Liebe Hanna, wähle einen ruhigen ', { gap: 'Hintergrund' }, ' und höchstens drei Farben. ',
          'Schreibe auf deine Folien nur kurze ', { gap: 'Stichpunkte' }, ' statt langer Sätze. ',
          'Vergiss am Ende niemals die ', { gap: 'Bildquelle' }, ' anzugeben!'
        ],
        bank: ['Hintergrund', 'Stichpunkte', 'Bildquelle', 'Musik']
      },
      keywords: ['Hintergrund', 'Stichpunkte', 'Schrift', 'Farben', 'Bildquelle'],
      profiPrompt: 'Gib Hanna 3 konkrete Design-Verbesserungen (Lesbarkeit, Layout, Urheberrecht) und begründe deren Wirkung auf Zuhörer.',
      profiMin: 20
    },
    '0.6:e1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Baue die erste Folie für ein Tier-Referat zusammen.',
        segments: [
          'Meine große ', { gap: 'Überschrift' }, ' nennt direkt den Namen des Tieres. ',
          'Darunter stehen drei kurze ', { gap: 'Stichpunkte' }, ' zu Lebensraum, Nahrung und Besonderheit. ',
          'Unter dem Foto notiere ich sauber die ', { gap: 'Bildquelle' }, '.'
        ],
        bank: ['Überschrift', 'Stichpunkte', 'Bildquelle', 'Hausaufgabe']
      },
      keywords: ['Überschrift', 'Stichpunkt', 'Lebensraum', 'Nahrung', 'Bildquelle'],
      profiPrompt: 'Plane eine komplette Folie (Titel, 3 knappe Stichpunkte mit max. 5 Wörtern je Punkt, Foto-Idee + Quellenangabe).',
      profiMin: 16
    },
    '1.1:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze das EVA-Prinzip am Geldautomaten.',
        segments: [
          '1. ', { gap: 'Eingabe' }, ': Du steckst die Karte ein und tippst deine PIN sowie den Betrag ein.', '\n',
          '2. ', { gap: 'Verarbeitung' }, ': Der Automat prüft die PIN und deinen Kontostand.', '\n',
          '3. ', { gap: 'Ausgabe' }, ': Die Geldscheine kommen aus dem Fach und ein Text erscheint auf dem Bildschirm.'
        ],
        bank: ['Eingabe', 'Verarbeitung', 'Ausgabe', 'Drucker']
      },
      keywords: ['Eingabe', 'Verarbeitung', 'Ausgabe', 'Karte', 'Bildschirm'],
      profiPrompt: 'Erkläre das EVA-Prinzip an einem selbst gewählten Gerät (z. B. Geldautomat oder Fahrkartenautomat) mit allen 3 Schritten präzise.',
      profiMin: 20
    },
    '1.1:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ordne die Teile des Headsets richtig ein.',
        segments: [
          'Am Headset ist das ', { gap: 'Mikrofon' }, ' das Eingabegerät, weil deine Stimme in den PC gelangt. ',
          'Die ', { gap: 'Ohrmuscheln' }, ' sind das Ausgabegerät, weil darüber Ton für dich hörbar herauskommt.'
        ],
        bank: ['Mikrofon', 'Ohrmuscheln', 'Scanner', 'Maus']
      },
      keywords: ['Mikrofon', 'Eingabe', 'Ohrmuscheln', 'Kopfhörer', 'Ausgabe'],
      profiPrompt: 'Erkläre am Headset und am Touchscreen, warum beide Kombi-Geräte für Eingabe und Ausgabe zugleich zuständig sind.',
      profiMin: 16
    },
    '1.2:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Warum ist Schritt 1 beim PC-Öffnen lebenswichtig?',
        segments: [
          'Man muss vorher immer den ', { gap: 'Netzstecker' }, ' ziehen, damit kein gefährlicher ', { gap: 'Stromschlag' }, ' droht. ',
          'Die ', { gap: 'Erdung' }, ' an der Heizung verhindert, dass statische Elektrizität empfindliche ', { gap: 'Bauteile' }, ' beschädigt.'
        ],
        bank: ['Netzstecker', 'Stromschlag', 'Erdung', 'Bauteile', 'Lüfter']
      },
      keywords: ['Stecker', 'Strom', 'Erdung', 'Bauteile', 'Heizung'],
      profiPrompt: 'Unterscheide den Schutz für dich selbst (Stromschlag) vom Schutz für die Hardware (statische Entladung) beim Öffnen.',
      profiMin: 20
    },
    '1.2:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze den dritten Punkt für die Zusammenbau-Checkliste.',
        segments: [
          'Vor dem Einschalten prüfe ich: Liegen keine ', { gap: 'Schrauben' }, ' oder Werkzeuge mehr im Gehäuse? ',
          'Außerdem schaue ich, ob das ', { gap: 'Gehäuse' }, ' komplett geschlossen ist und alle ', { gap: 'Stecker' }, ' fest sitzen.'
        ],
        bank: ['Schrauben', 'Gehäuse', 'Stecker', 'Bilder']
      },
      keywords: ['Schrauben', 'Kabel', 'Gehäuse', 'Lüfter', 'prüfen'],
      profiPrompt: 'Formuliere eine konkrete dritte Prüffrage für den gelben Zettel und begründe, welcher Fehler ohne sie passiert.',
      profiMin: 14
    },
    '1.3:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Empfehlung für Laras Referat.',
        segments: [
          'Für Laras Referat empfehle ich ein ', { gap: 'Laptop' }, ' oder Notebook. ',
          'Ein großer Vorteil ist die richtige ', { gap: 'Tastatur' }, ' zum schnellen Schreiben von Texten. ',
          'Ein Nachteil gegenüber dem Tablet ist, dass es etwas ', { gap: 'schwerer' }, ' in der Tasche ist.'
        ],
        bank: ['Laptop', 'Tastatur', 'schwerer', 'Lautsprecher']
      },
      keywords: ['Laptop', 'Vorteil', 'Nachteil', 'Tastatur', 'Referat'],
      profiPrompt: 'Empfiehl Lara ein passendes Informatiksystem, wäge je 1 klaren Vorteil und Nachteil ab und nenne ein passendes Betriebssystem.',
      profiMin: 21
    },
    '1.3:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Entdecke versteckte Informatiksysteme im Alltag.',
        segments: [
          'Auch eine ', { gap: 'Waschmaschine' }, ' ist ein Informatiksystem: Sie misst die Temperatur und steuert das Programm. ',
          'Ein zweites Beispiel ist ein ', { gap: 'Navigationsgerät' }, ' im Auto, das den schnellsten Weg berechnet.'
        ],
        bank: ['Waschmaschine', 'Navigationsgerät', 'Holzstuhl', 'Bleistift']
      },
      keywords: ['Alltag', 'Sensor', 'Steuerung', 'verarbeitet', 'Gerät'],
      profiPrompt: 'Beschreibe 2 versteckte Informatiksysteme und erkläre jeweils, welche Daten sie aufnehmen (E) und wie sie reagieren (V/A).',
      profiMin: 18
    },
    '1.4:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Warum ist „Max2009“ unsicher?',
        segments: [
          '„Max2009“ ist unsicher, weil der eigene ', { gap: 'Vorname' }, ' und das Geburtsjahr leicht erraten werden. ',
          'Außerdem fehlen ', { gap: 'Sonderzeichen' }, ' und es ist insgesamt zu ', { gap: 'kurz' }, '. ',
          'Mit dem ', { gap: 'Satz-Trick' }, ' baut Max aus den Anfangsbuchstaben ein starkes Passwort.'
        ],
        bank: ['Vorname', 'Sonderzeichen', 'kurz', 'Satz-Trick', 'Ordner']
      },
      keywords: ['Vorname', 'Geburtsjahr', 'Sonderzeichen', 'kurz', 'Satz-Trick'],
      profiPrompt: 'Analysiere „Max2009“ anhand aller 4 Passwortregeln und entwickle ein konkretes Beispiel mit eigenem Merksatz.',
      profiMin: 22
    },
    '1.4:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Diese 3 Passwort-Arten sind tabu!',
        segments: [
          '1. Ich nehme niemals einfache ', { gap: 'Zahlenfolgen' }, ' wie 123456, weil Programme sie sofort knacken. ',
          '2. Ich nehme keine eigenen ', { gap: 'Namen' }, ' oder Haustiernamen, weil Fremde sie kennen könnten. ',
          '3. Ich nehme nicht dasselbe ', { gap: 'Passwort' }, ' für mehrere verschiedene Konten.'
        ],
        bank: ['Zahlenfolgen', 'Namen', 'Passwort', 'Kabel']
      },
      keywords: ['Zahlenfolge', 'Name', 'Wörterbuch', 'erraten', 'Konten'],
      profiPrompt: 'Nenne 3 Tabu-Passwortarten mit Begründung und erkläre, warum ein einziges Passwort für alle Dienste gefährlich ist.',
      profiMin: 20
    },
    '1.5:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: So kommt Timos Referat sicher in die Schule.',
        segments: [
          'Timo kann sein Referat auf einem ', { gap: 'USB-Stick' }, ' mitnehmen oder in der ', { gap: 'Cloud' }, ' speichern. ',
          'Zusätzlich sollte er zu Hause ein ', { gap: 'Backup' }, ' anlegen, damit bei Verlust oder Defekt nichts verloren geht.'
        ],
        bank: ['USB-Stick', 'Cloud', 'Backup', 'Drucker']
      },
      keywords: ['USB-Stick', 'Cloud', 'Backup', 'Sicherheitskopie', 'Verlust'],
      profiPrompt: 'Vergleiche USB-Stick und Schul-Cloud (IServ) für Timo hinsichtlich Verfügbarkeit und Datensicherheit inkl. Backup-Plan.',
      profiMin: 20
    },
    '1.5:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die goldene Backup-Regel.',
        segments: [
          'Wichtige Dateien gehören niemals nur auf ein ', { gap: 'einziges' }, ' Gerät. ',
          'Mach regelmäßig eine ', { gap: 'Sicherheitskopie' }, ' auf einem zweiten Speicher, dann ist ein kaputter ', { gap: 'USB-Stick' }, ' kein Problem!'
        ],
        bank: ['einziges', 'Sicherheitskopie', 'USB-Stick', 'Monitor']
      },
      keywords: ['Sicherheitskopie', 'Backup', 'zweiter', 'Speicher', 'regelmäßig'],
      profiPrompt: 'Formuliere eine einprägsame Backup-Regel für die Klasse 5/6 und begründe sie am Beispiel von Janas defektem USB-Stick.',
      profiMin: 16
    },
    '1.6:w1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Erklärung zum Dateimanager.',
        segments: [
          'Der ', { gap: 'Navigationsbereich' }, ' links zeigt den Ordnerbaum im Überblick. ',
          'Der ', { gap: 'Inhaltsbereich' }, ' rechts zeigt alle Dateien im ausgewählten Ordner. ',
          'Man verschiebt „Grundlagen“ in „Informatik“, damit alle passenden Themen ', { gap: 'zusammen' }, ' liegen.'
        ],
        bank: ['Navigationsbereich', 'Inhaltsbereich', 'zusammen', 'Passwort']
      },
      keywords: ['Navigationsbereich', 'Inhaltsbereich', 'Ordnerbaum', 'Ordnung', 'Thema'],
      profiPrompt: 'Erkläre die Arbeitsteilung von Navigations- und Inhaltsbereich und begründe, welchen Vorteil eine saubere Ordner-Hierarchie hat.',
      profiMin: 22
    },
    '1.6:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze die Foto-Pfade für Emre.',
        segments: [
          'Ein guter Pfad für Urlaubsfotos lautet: ', { gap: 'D:\\Fotos\\Urlaub\\2026' }, '. ',
          'Für Familienfeste passt: ', { gap: 'D:\\Fotos\\Familie\\Geburtstag' }, '. ',
          'Neue Jahre wie 2027 bekommen einfach einen neuen ', { gap: 'Unterordner' }, ' und bleiben sofort geordnet.'
        ],
        bank: ['D:\\Fotos\\Urlaub\\2026', 'D:\\Fotos\\Familie\\Geburtstag', 'Unterordner', 'C:\\Papierkorb']
      },
      keywords: ['D:\\', 'Ordner', 'Unterordner', 'Jahr', 'sortiert'],
      profiPrompt: 'Entwirf 2 vollständige Windows-Pfade (mit D:\\ und \\) für Emres 1000 Fotos und begründe die Skalierbarkeit bis 2030.',
      profiMin: 20
    },
    '1.7:z1:text': {
      cloze: {
        intro: 'Einsteiger-Modus: Ergänze dein Kapitäns-Logbuch für Mediatown & Systemia.',
        segments: [
          'Auf der Insel Systemia habe ich gelernt, wie Computer nach dem ', { gap: 'EVA-Prinzip' }, ' arbeiten. ',
          'Besonders wichtig im Alltag sind starke ', { gap: 'Passwörter' }, ' nach dem Satz-Trick. ',
          'Meine Dateien halte ich mit klaren ', { gap: 'Ordnern' }, ' und einem regelmäßigen ', { gap: 'Backup' }, ' sicher.'
        ],
        bank: ['EVA-Prinzip', 'Passwörter', 'Ordnern', 'Backup', 'Drucker']
      },
      keywords: ['EVA', 'Passwort', 'Ordner', 'Backup', 'Sicherheit'],
      profiPrompt: 'Reflektiere deinen Lernweg in Kapitel 1: Was war dein größtes Aha-Erlebnis und welche 2 Regeln wendest du ab heute am eigenen Gerät an?',
      profiMin: 20
    }
  };

  /* ================= UI-Styles & Hilfsfunktionen (nur im Browser) ================= */
  var ENHANCE_CSS = [
    '.diff-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 14px;padding:10px 14px;border:1.5px solid var(--line,#dce6ec);border-radius:14px;background:var(--surface-2,#f6f9fb)}',
    '.diff-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.diff-lbl{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#526674)}',
    '.diff-group{display:inline-flex;flex-wrap:wrap;gap:6px;background:var(--surface,#fff);padding:4px;border-radius:12px;border:1.5px solid var(--line,#dce6ec)}',
    '.diff-btn{min-height:44px;border:1.5px solid transparent;background:transparent;color:var(--ink,#223746);border-radius:9px;padding:6px 13px;font-size:14.5px;font-weight:600;display:inline-flex;align-items:center;gap:6px;transition:background .15s ease,border-color .15s ease,color .15s ease}',
    '.diff-btn:hover{background:var(--accent-soft,var(--blue-soft,#e2f0fa))}',
    '.diff-btn[aria-checked="true"]{background:var(--accent,var(--blue,#006bb6));color:#fff;border-color:var(--accent-dark,var(--c-blue-dark,#005990))}',
    '.diff-btn[data-lv="einsteiger"][aria-checked="true"]{background:#0f8a6e;border-color:#0b6b55}',
    '.diff-btn[data-lv="profi"][aria-checked="true"]{background:#c44d00;border-color:#9a3a00}',
    '.diff-desc{font-size:13.5px;color:var(--muted,#526674);flex:1 1 220px;line-height:1.45}',
    '.diff-retry-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:14px;color:var(--muted,#526674);padding:4px 2px}',
    '.task-fb{display:flex;flex-direction:column;gap:8px;border:1.5px solid var(--line,#dce6ec);border-radius:14px;padding:12px 16px;font-size:16px;font-weight:500;line-height:1.5;background:var(--surface-2,#f6f9fb);margin-top:4px}',
    '.task-fb:empty,.task-fb[hidden]{display:none}',
    '.task-fb.is-good{background:var(--good-soft,#ecfdf5);border-color:#74be97;color:var(--good,#047857)}',
    '.task-fb.is-warn{background:var(--warn-soft,#fffbeb);border-color:#e2c56b;color:var(--warn,#92400e)}',
    '.task-fb.is-bad{background:var(--bad-soft,#fae1dc);border-color:#e5a39c;color:var(--bad,#bf3e2d)}',
    '.task-fb-head{display:flex;align-items:flex-start;gap:10px}',
    '.task-fb-ic{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:700;color:#fff;margin-top:1px}',
    '.task-fb.is-good .task-fb-ic{background:var(--good,#047857)}',
    '.task-fb.is-warn .task-fb-ic{background:#b45309}',
    '.task-fb.is-bad .task-fb-ic{background:var(--bad,#bf3e2d)}',
    '.fb-nudge-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:4px}',
    '.word-bank-inline{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line,#dce6ec);background:var(--surface-2,#f6f9fb)}',
    '.word-bank-inline b{font-size:14px;color:var(--ink,#223746)}',
    '.profi-box{display:flex;flex-direction:column;gap:8px;padding:12px 16px;border-radius:12px;border:1.5px solid #f3b88c;background:#fff7f0;font-size:15px}',
    '.kw-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}',
    '.kw-pill{font-size:13px;font-weight:600;padding:3px 10px;border-radius:99px;border:1.5px solid var(--line,#dce6ec);background:#fff;color:var(--muted,#526674)}',
    '.kw-pill.hit{border-color:var(--good,#047857);background:var(--good-soft,#ecfdf5);color:var(--good,#047857)}',
    '.sort-focus{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border:1.5px solid var(--accent,var(--blue,#006bb6));border-radius:14px;background:var(--accent-soft,var(--blue-soft,#e2f0fa))}',
    '.sort-focus-meta{font-size:13.5px;font-weight:600;color:var(--accent-dark,var(--ink,#223746))}',
    '.gap-input{min-height:44px;min-width:145px;max-width:220px;border:1.5px solid var(--accent,var(--blue,#006bb6));border-radius:8px;padding:4px 10px;margin:0 4px;background:#fff;font-size:17px;font-weight:600;text-align:center}',
    '.gap-input.locked{border-color:var(--good,#047857);background:var(--good-soft,#ecfdf5);color:var(--good,#047857)}',
    '.gap-input.shake{border-color:var(--bad,#bf3e2d);background:var(--bad-soft,#fae1dc)}',
    '.star-rubric-5{display:flex;flex-direction:column;gap:12px}',
    '.star-bar-5{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
    '.star-glyphs{font-size:26px;letter-spacing:2px;color:#d89c14;line-height:1}',
    '.grade-pill{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:4px 12px;border-radius:99px;font-size:14.5px;font-weight:700;border:1.5px solid #e2c56b;background:#fff8db;color:#785200}',
    '.grade-pill.n1,.grade-pill.n2{background:var(--good-soft,#ecfdf5);border-color:#74be97;color:var(--good,#047857)}',
    '.grade-pill.n5{background:var(--bad-soft,#fae1dc);border-color:#e5a39c;color:var(--bad,#bf3e2d)}',
    '.rubric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}',
    '.rubric-cell{background:#fff;border:1.5px solid var(--line,#dce6ec);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;font-size:13.5px}',
    '.rubric-cell b{font-size:15px;color:var(--ink,#223746);font-variant-numeric:tabular-nums}',
    '.rubric-legend{font-size:13px;color:var(--muted,#526674);line-height:1.5}',
    '.klasse-picker{display:flex;flex-direction:column;gap:8px}',
    '.klasse-select,.klasse-custom{min-height:48px;width:100%;border:1.5px solid var(--line,#dce6ec);border-radius:12px;padding:10px 14px;font-size:17px;background:var(--surface-2,#f6f9fb)}'
  ].join('\n');

  function injectStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('hvh-enhance-css')) return;
    var st = document.createElement('style');
    st.id = 'hvh-enhance-css';
    st.textContent = ENHANCE_CSS;
    document.head.appendChild(st);
  }

  var LEVEL_META = {
    einsteiger: {
      label: 'Einsteiger',
      icon: '🌱',
      desc: 'Mit Hilfen (z. B. Lückentext, Wortbank oder 1-Karte-Schritt) – bis 3 Sterne (Note 3).'
    },
    standard: {
      label: 'Standard',
      icon: '🧭',
      desc: 'Reguläres Klassen-Niveau mit Tipps bei Bedarf – bis 5 Sterne (Note 1–2).'
    },
    profi: {
      label: 'Profi',
      icon: '🚀',
      desc: 'Ohne Vorgaben, eigener Transfer & volle Herausforderung – beste Chancen auf 5 Sterne (Note 1).'
    }
  };

  function getTaskLevel(taskObj, partObj) {
    if (partObj && partObj.selectedLevel) return normalizeLevel(partObj.selectedLevel);
    if (partObj && partObj.solvedLevel) return normalizeLevel(partObj.solvedLevel);
    if (partObj && partObj.level) return normalizeLevel(partObj.level);
    if (taskObj && taskObj.selectedLevel) return normalizeLevel(taskObj.selectedLevel);
    if (taskObj && taskObj.solvedLevel) return normalizeLevel(taskObj.solvedLevel);
    if (taskObj && taskObj.level) return normalizeLevel(taskObj.level);
    return 'standard';
  }

  function setTaskLevel(taskObj, partObj, level) {
    var lv = normalizeLevel(level);
    if (taskObj) {
      taskObj.selectedLevel = lv;
      if (taskObj.status !== 'erledigt') taskObj.level = lv;
    }
    if (partObj) {
      partObj.selectedLevel = lv;
      if (!partObj.done) partObj.level = lv;
    }
    return lv;
  }

  function showFeedback(fbEl, type, text, extraNode) {
    if (!fbEl) return;
    fbEl.innerHTML = '';
    if (!text && !extraNode) {
      fbEl.className = 'task-fb';
      fbEl.hidden = true;
      return;
    }
    var kind = (type === 'good' || type === 'bad' || type === 'warn') ? type : 'warn';
    fbEl.hidden = false;
    fbEl.className = 'task-fb is-' + kind;
    var head = document.createElement('div');
    head.className = 'task-fb-head';
    var ic = document.createElement('span');
    ic.className = 'task-fb-ic';
    ic.setAttribute('aria-hidden', 'true');
    ic.textContent = kind === 'good' ? '✓' : (kind === 'bad' ? '✗' : '!');
    var txt = document.createElement('span');
    txt.textContent = text;
    head.appendChild(ic);
    head.appendChild(txt);
    fbEl.appendChild(head);
    if (extraNode) fbEl.appendChild(extraNode);
    try {
      var red = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      fbEl.scrollIntoView({ behavior: red ? 'auto' : 'smooth', block: 'nearest' });
    } catch (e) {}
  }

  function mountLevelBar(taskBox, opts) {
    injectStyles();
    if (!taskBox) return null;
    var current = normalizeLevel(opts.level);
    var bar = document.createElement('div');
    bar.className = 'diff-bar';

    var metaWrap = document.createElement('div');
    metaWrap.className = 'diff-meta';
    var lbl = document.createElement('span');
    lbl.className = 'diff-lbl';
    lbl.textContent = 'Schwierigkeit:';

    var group = document.createElement('div');
    group.className = 'diff-group';
    group.setAttribute('role', 'radiogroup');
    group.setAttribute('aria-label', 'Schwierigkeitsgrad wählen');

    var desc = document.createElement('span');
    desc.className = 'diff-desc';
    desc.textContent = LEVEL_META[current].desc;

    var btns = {};
    ['einsteiger', 'standard', 'profi'].forEach(function (lv) {
      var info = LEVEL_META[lv];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'diff-btn';
      b.dataset.lv = lv;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', lv === current ? 'true' : 'false');
      b.textContent = info.icon + ' ' + info.label;
      b.addEventListener('click', function () {
        if (lv === current) return;
        current = lv;
        Object.keys(btns).forEach(function (k) {
          btns[k].setAttribute('aria-checked', k === current ? 'true' : 'false');
        });
        desc.textContent = LEVEL_META[current].desc;
        if (typeof opts.onChange === 'function') opts.onChange(current);
      });
      btns[lv] = b;
      group.appendChild(b);
    });

    metaWrap.appendChild(lbl);
    metaWrap.appendChild(group);
    bar.appendChild(metaWrap);
    bar.appendChild(desc);

    var head = taskBox.querySelector('.task-head');
    if (head && head.nextSibling) {
      taskBox.insertBefore(bar, head.nextSibling);
    } else if (head) {
      taskBox.appendChild(bar);
    } else {
      taskBox.insertBefore(bar, taskBox.firstChild);
    }

    if (opts.done && current !== 'profi' && typeof opts.onUpgrade === 'function') {
      var nextLv = current === 'einsteiger' ? 'standard' : 'profi';
      var retryRow = document.createElement('div');
      retryRow.className = 'diff-retry-row';
      var retryTxt = document.createElement('span');
      retryTxt.textContent = 'Aufgabe auf „' + LEVEL_META[current].label + '“ gelöst.';
      var retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'btn small ghost';
      retryBtn.textContent = 'Für mehr Sterne auf „' + LEVEL_META[nextLv].label + '“ verbessern →';
      retryBtn.addEventListener('click', function () {
        opts.onUpgrade(nextLv);
      });
      retryRow.appendChild(retryTxt);
      retryRow.appendChild(retryBtn);
      bar.appendChild(retryRow);
    }

    return bar;
  }

  function createAntiGuessGuard(taskObj, partObj, opts) {
    var lastWrongAt = 0;
    var wrongStreak = 0;
    var cooldownTimer = null;
    var options = opts || {};

    function applyCooldown(buttons, seconds) {
      var list = (Array.isArray(buttons) ? buttons : [buttons]).filter(Boolean);
      if (!list.length) return;
      clearInterval(cooldownTimer);
      var rem = seconds;
      var saved = list.map(function (b) {
        return { el: b, text: b.textContent, wasDisabled: b.disabled };
      });
      function tick() {
        saved.forEach(function (item, idx) {
          if (!item.el.isConnected) return;
          if (rem > 0) {
            item.el.disabled = true;
            if (idx === 0 && !item.el.classList.contains('opt')) {
              item.el.textContent = 'Kurz lesen … (' + rem + ' s)';
            }
          } else {
            item.el.textContent = item.text;
            if (!item.wasDisabled && !item.el.classList.contains('bad') && !item.el.classList.contains('good')) {
              item.el.disabled = false;
            }
          }
        });
        if (rem <= 0) clearInterval(cooldownTimer);
        rem--;
      }
      tick();
      cooldownTimer = setInterval(tick, 1000);
    }

    function buildNudgeRow() {
      var row = document.createElement('div');
      row.className = 'fb-nudge-row';
      if (typeof options.onOpenTip === 'function') {
        var tb = document.createElement('button');
        tb.type = 'button';
        tb.className = 'btn small ghost';
        tb.textContent = '💡 Tipp öffnen';
        tb.addEventListener('click', options.onOpenTip);
        row.appendChild(tb);
      }
      var curLv = getTaskLevel(taskObj, partObj);
      if (curLv !== 'einsteiger' && typeof options.onSwitchEinsteiger === 'function') {
        var eb = document.createElement('button');
        eb.type = 'button';
        eb.className = 'btn small ghost';
        eb.textContent = '🌱 Auf Einsteiger wechseln';
        eb.addEventListener('click', options.onSwitchEinsteiger);
        row.appendChild(eb);
      }
      return row.childNodes.length ? row : null;
    }

    return {
      recordSuccess: function () {
        wrongStreak = 0;
        clearInterval(cooldownTimer);
      },
      recordWrong: function (buttons, minWaitMs) {
        var now = Date.now();
        var fast = lastWrongAt > 0 && (now - lastWrongAt) < (minWaitMs || 2500);
        lastWrongAt = now;
        wrongStreak++;
        if (fast || wrongStreak >= 2) {
          if (taskObj) taskObj.guessCount = Number(taskObj.guessCount || 0) + 1;
          if (partObj) partObj.guessCount = Number(partObj.guessCount || 0) + 1;
          applyCooldown(buttons, 3);
          return { triggered: true, fast: fast, wrongStreak: wrongStreak, nudgeEl: buildNudgeRow() };
        }
        return { triggered: false, fast: false, wrongStreak: wrongStreak, nudgeEl: null };
      },
      dispose: function () {
        clearInterval(cooldownTimer);
      }
    };
  }

  /* ================= Differenzierte Freitext-Aufgabe ================= */
  function renderTextTaskDiff(id, part, lessonId, cfg, helpers) {
    injectStyles();
    var p = helpers.P(id, part);
    var tObj = helpers.T(id);
    var level = getTaskLevel(tObj, p);
    var key = String(lessonId) + ':' + id + ':' + part;
    var diffSpec = DIFF_TEXTS[key] || null;
    var h = helpers.h;
    var countWords = helpers.countWords;

    // 1. EINSTEIGER -> interaktiver Lückentext (falls im Katalog)
    if (level === 'einsteiger' && diffSpec && diffSpec.cloze) {
      var cloze = diffSpec.cloze;
      p.clozeLocked = p.clozeLocked || {};
      p.clozeChecks = p.clozeChecks || 0;
      var answers = cloze.segments.filter(function (s) { return typeof s === 'object'; }).map(function (s) { return s.gap; });
      var cur = {};
      var sel = null;

      var introLine = h('p', { class: 'hint-line' }, cloze.intro + ' Klicke unten ein Wort an – es springt in die nächste freie Lücke.');
      var textEl = h('div', { class: 'gaptext' });
      var bank = h('div', { class: 'bank' });
      var fb = h('div', { class: 'task-fb', role: 'status', 'aria-live': 'polite', hidden: true });
      var gapEls = [];
      var wordEls = {};

      var gi = 0;
      cloze.segments.forEach(function (s) {
        if (s === '\n') { textEl.append(h('br')); return; }
        if (typeof s === 'string') { textEl.append(s); return; }
        var idx = gi++;
        var g = h('button', { class: 'gap', type: 'button' });
        g.addEventListener('click', function () {
          if (p.clozeLocked[idx]) return;
          if (cur[idx]) { wordEls[cur[idx]].disabled = false; delete cur[idx]; sel = idx; }
          else sel = (sel === idx ? null : idx);
          renderGaps();
          helpers.touch(id);
        });
        gapEls.push(g);
        textEl.append(g);
      });

      helpers.shuffle(cloze.bank).forEach(function (w) {
        var b = h('button', { class: 'word', type: 'button' }, w);
        b.addEventListener('click', function () {
          var target = sel;
          if (target == null || p.clozeLocked[target] || cur[target]) {
            target = gapEls.findIndex(function (_, i) { return !p.clozeLocked[i] && !cur[i]; });
          }
          if (target < 0) return;
          cur[target] = w;
          b.disabled = true;
          sel = null;
          renderGaps();
          helpers.touch(id);
          showFeedback(fb, '', '');
        });
        wordEls[w] = b;
        bank.append(b);
      });

      Object.keys(p.clozeLocked).forEach(function (k) {
        var w = p.clozeLocked[k];
        if (wordEls[w]) wordEls[w].disabled = true;
      });

      function renderGaps() {
        gapEls.forEach(function (g, i) {
          var w = p.clozeLocked[i] || cur[i];
          g.textContent = w || '…………';
          g.classList.toggle('locked', !!p.clozeLocked[i]);
          g.classList.toggle('sel', sel === i);
        });
      }

      var checkBtn = h('button', { class: 'btn', type: 'button' }, 'Prüfen');
      var tips = [];
      if (cfg.tips) cfg.tips.forEach(function (t) { tips.push(typeof t === 'string' ? { html: t } : t); });
      tips.push({
        solution: true,
        action: function () {
          var open = answers.map(function (_, i) { return i; }).filter(function (i) { return !p.clozeLocked[i]; });
          if (!open.length) return;
          var i = open[0];
          if (cur[i]) { wordEls[cur[i]].disabled = false; delete cur[i]; }
          Object.keys(cur).forEach(function (k) { if (cur[k] === answers[i]) delete cur[k]; });
          p.clozeLocked[i] = answers[i];
          if (wordEls[answers[i]]) wordEls[answers[i]].disabled = true;
          p.solved = (p.solved || 0) + 1;
          renderGaps();
          showFeedback(fb, 'warn', 'Eine Lücke wurde ausgefüllt.');
          finishIfAll();
        }
      });
      var ladder = helpers.helpLadder(id, part, tips);
      var guard = createAntiGuessGuard(tObj, p, {
        onOpenTip: function () {
          var hb = ladder.el.querySelector('.btn-help');
          if (hb && !hb.hidden) hb.click();
        }
      });

      function finishIfAll() {
        if (answers.every(function (_, i) { return p.clozeLocked[i]; })) {
          guard.recordSuccess();
          var renderedText = cloze.segments.map(function (s) { return typeof s === 'object' ? s.gap : s; }).join('');
          helpers.partDone(id, part, {
            level: 'einsteiger',
            score: p.firstScore == null ? answers.length : p.firstScore,
            max: answers.length,
            text: renderedText,
            words: countWords(renderedText),
            savedAt: helpers.iso()
          });
          checkBtn.hidden = true;
          showFeedback(fb, 'good', 'Lückentext richtig gelöst! ✓ Du kannst oben auf „Standard“ oder „Profi“ weiter üben.');
          return true;
        }
        return false;
      }

      checkBtn.addEventListener('click', function () {
        var open = answers.map(function (_, i) { return i; }).filter(function (i) { return !p.clozeLocked[i]; });
        var empty = open.filter(function (i) { return !cur[i]; });
        if (empty.length) {
          showFeedback(fb, 'warn', 'Es fehlen noch ' + empty.length + ' Lücken.');
          return;
        }
        var right = 0, wrong = 0;
        open.forEach(function (i) {
          if (cur[i] === answers[i]) {
            right++;
            p.clozeLocked[i] = cur[i];
            delete cur[i];
          } else {
            wrong++;
            if (wordEls[cur[i]]) wordEls[cur[i]].disabled = false;
            delete cur[i];
            gapEls[i].classList.add('shake');
            setTimeout(function () { gapEls[i].classList.remove('shake'); }, 500);
          }
        });
        p.clozeChecks++;
        tObj.attempts = (tObj.attempts || 0) + 1;
        if (p.firstScore == null) p.firstScore = right;
        renderGaps();
        if (!finishIfAll()) {
          var gRes = guard.recordWrong(checkBtn);
          var msgTxt = right + ' richtig, ' + wrong + ' noch falsch. Lies den Satz genau und probiere es nochmal!';
          if (gRes.triggered) msgTxt += ' (Kurze Lesepause aktiviert)';
          showFeedback(fb, 'bad', msgTxt, gRes.nudgeEl);
          if (p.clozeChecks >= 2) ladder.nudge();
          helpers.saveState();
        }
      });

      renderGaps();
      var solvedCloze = !!(p.done && (!p.solvedLevel || p.solvedLevel === 'einsteiger'));
      if (solvedCloze) {
        answers.forEach(function (a, i) { p.clozeLocked[i] = a; if (wordEls[a]) wordEls[a].disabled = true; });
        renderGaps();
        checkBtn.hidden = true;
        showFeedback(fb, 'good', 'Lückentext richtig gelöst! ✓');
      }

      return h('div', { style: 'display:flex;flex-direction:column;gap:16px' },
        introLine,
        textEl,
        bank,
        h('div', { class: 'row' }, checkBtn),
        fb,
        ladder.el
      );
    }

    // 2. STANDARD & PROFI -> Freitext mit passendem Gerüst
    var isProfi = level === 'profi';
    var minWords = isProfi && diffSpec && diffSpec.profiMin ? diffSpec.profiMin : (cfg.min || 10);
    var keywords = (diffSpec && diffSpec.keywords) ? diffSpec.keywords : [];

    var topHelpers = [];
    if (!isProfi && (cfg.starters || keywords.length)) {
      var bankBox = h('div', { class: 'word-bank-inline' });
      if (cfg.starters && cfg.starters.length) {
        bankBox.append(h('b', {}, 'Satzanfänge zum Anklicken:'));
        bankBox.append(h('div', { class: 'chips' }, cfg.starters.map(function (s) {
          return h('button', { class: 'chip', type: 'button', onclick: function () { insertText(s); } }, s);
        })));
      }
      if (keywords.length) {
        bankBox.append(h('b', { style: 'margin-top:4px' }, 'Wortspeicher (Fachbegriffe zum Anklicken):'));
        bankBox.append(h('div', { class: 'chips' }, keywords.map(function (kw) {
          return h('button', { class: 'chip', type: 'button', onclick: function () { insertText(kw); } }, kw);
        })));
      }
      topHelpers.push(bankBox);
    }

    var kwPillEls = {};
    if (isProfi && diffSpec) {
      var profiBox = h('div', { class: 'profi-box' });
      profiBox.append(h('strong', {}, '🚀 Profi-Auftrag: '), h('span', {}, diffSpec.profiPrompt));
      if (keywords.length) {
        var pillRow = h('div', { class: 'kw-pills' }, h('span', { style: 'font-size:13px;font-weight:600;margin-right:4px' }, 'Fachbegriffe:'));
        keywords.forEach(function (kw) {
          var kp = h('span', { class: 'kw-pill' }, kw);
          kwPillEls[kw] = kp;
          pillRow.append(kp);
        });
        profiBox.append(pillRow);
      }
      topHelpers.push(profiBox);
    }

    var solvedText = !!(p.done && (!p.solvedLevel || p.solvedLevel === level));
    var ta = h('textarea', {
      id: 'ta-' + id + '-' + part,
      rows: cfg.rows || (isProfi ? 5 : 4),
      placeholder: isProfi ? 'Formuliere deine Antwort frei in ganzen Sätzen …' : (cfg.placeholder || 'Schreibe hier …'),
      spellcheck: 'true'
    });
    ta.value = (solvedText && p.text != null) ? p.text : (p.draft || '');

    var cnt = h('span', { class: 'count' });
    var fbText = h('div', { class: 'task-fb', role: 'status', 'aria-live': 'polite', hidden: true });
    var saveBtn = h('button', { class: 'btn', type: 'button' }, 'Antwort speichern');

    function matchedKeywordsCount(val) {
      var low = String(val || '').toLowerCase();
      var hits = 0;
      keywords.forEach(function (kw) {
        var stem = kw.toLowerCase().replace(/[^a-zäöüß0-9]/g, '').slice(0, 6);
        var ok = stem && low.indexOf(stem) >= 0;
        if (ok) hits++;
        if (kwPillEls[kw]) kwPillEls[kw].classList.toggle('hit', !!ok);
      });
      return hits;
    }

    function upd() {
      var w = countWords(ta.value);
      var kwHits = matchedKeywordsCount(ta.value);
      var kwTxt = isProfi && keywords.length ? (' · ' + kwHits + '/' + keywords.length + ' Fachbegriffe') : '';
      cnt.textContent = w + ' ' + (w === 1 ? 'Wort' : 'Wörter') + ' (mindestens ' + minWords + ')' + kwTxt;
      cnt.classList.toggle('ok', w >= minWords);
      saveBtn.disabled = w < minWords;
    }

    function insertText(s) {
      var pre = ta.value && !/\s$/.test(ta.value) ? ' ' : '';
      ta.value += pre + s + ' ';
      ta.focus();
      p.startersUsed = (p.startersUsed || 0) + 1;
      helpers.touch(id);
      upd();
      helpers.saveSoon();
    }

    var draftT = null;
    ta.addEventListener('input', function () {
      helpers.touch(id);
      upd();
      clearTimeout(draftT);
      draftT = setTimeout(function () { p.draft = ta.value; helpers.saveState(); }, 700);
      if (p.done && ta.value.trim() !== p.text) {
        showFeedback(fbText, 'warn', 'Text geändert – bitte noch einmal auf „Antwort speichern“ klicken.');
      }
    });

    saveBtn.addEventListener('click', function () {
      var txt = ta.value.trim();
      var words = countWords(txt);
      var kwHits = matchedKeywordsCount(txt);
      clearTimeout(draftT);
      helpers.partDone(id, part, {
        level: level,
        text: txt,
        words: words,
        keywordsMatched: kwHits,
        saves: (p.saves || 0) + 1,
        savedAt: helpers.iso()
      });
      delete p.draft;
      var msg = 'Antwort gespeichert! ✓ (' + words + ' Wörter';
      if (keywords.length) msg += ', ' + kwHits + ' Fachbegriffe genutzt';
      msg += ')';
      showFeedback(fbText, 'good', msg);
    });

    var tips = [];
    if (isProfi && cfg.starters) {
      tips.push({
        html: 'Optionaler Satzanfang:',
        node: function () {
          return h('div', { class: 'chips' }, cfg.starters.map(function (s) {
            return h('button', { class: 'chip', type: 'button', onclick: function () { insertText(s); } }, s);
          }));
        }
      });
    }
    if (cfg.tips) cfg.tips.forEach(function (t) { tips.push(typeof t === 'string' ? { html: t } : t); });
    var ladder = tips.length ? helpers.helpLadder(id, part, tips) : null;

    upd();
    if (solvedText && p.text != null) {
      showFeedback(fbText, 'good', 'Gespeichert ✓ (' + countWords(p.text) + ' Wörter)');
    }

    return h('div', { class: 'text-task' },
      topHelpers,
      ta,
      h('div', { class: 'row' }, saveBtn, cnt),
      fbText,
      ladder ? ladder.el : null
    );
  }

  /* ================= 5-Sterne- & Noten-Rubrik ================= */
  function renderStarBreakdown(rating, opts) {
    injectStyles();
    var r = rating || calcStationRating(null, []);
    var compact = opts && opts.compact;
    var wrap = document.createElement('div');
    wrap.className = 'star-rubric-5';

    var bar = document.createElement('div');
    bar.className = 'star-bar-5';

    var glyphs = document.createElement('span');
    glyphs.className = 'star-glyphs';
    glyphs.setAttribute('aria-label', r.stars + ' von 5 Sternen');
    glyphs.textContent = starString(r.stars, 5);

    var gradePill = document.createElement('span');
    gradePill.className = 'grade-pill' + (r.note ? (' n' + r.note) : '');
    gradePill.textContent = r.note
      ? (r.stars + '/5 ★ · Note ' + r.note + ' (' + r.gradeLabel + ')')
      : 'Noch offen (0/5 ★)';

    bar.appendChild(glyphs);
    bar.appendChild(gradePill);
    wrap.appendChild(bar);

    if (!compact) {
      var grid = document.createElement('div');
      grid.className = 'rubric-grid';
      var cells = [
        { k: 'Pflichtaufgaben', v: r.done + ' / ' + r.total + ' (' + r.pct + ' %)' },
        { k: 'Qualität & Genauigkeit', v: r.qualityPct + ' % (Erstversuch ' + r.accPct + ' %)' },
        { k: 'Schwierigkeits-Mix', v: 'E:' + r.levels.einsteiger + ' · S:' + r.levels.standard + ' · P:' + r.levels.profi },
        { k: 'Selbstständigkeit', v: r.solutionCount + ' Hilfen · ' + r.guessCount + ' Rate-Warn.' }
      ];
      cells.forEach(function (c) {
        var cell = document.createElement('div');
        cell.className = 'rubric-cell';
        var span = document.createElement('span');
        span.textContent = c.k;
        var b = document.createElement('b');
        b.textContent = c.v;
        cell.appendChild(span);
        cell.appendChild(b);
        grid.appendChild(cell);
      });
      wrap.appendChild(grid);
    }

    var leg = document.createElement('p');
    leg.className = 'rubric-legend';
    leg.textContent = 'Bewertung: 5★ = Note 1 (≥90 %, Standard/Profi, ohne Lösungshilfe) · 4★ = Note 2 (≥75 %) · 3★ = Note 3 (≥60 % / Einsteiger) · 2★ = Note 4 (≥42 %) · 1★ = Note 5 (im Aufbau).';
    wrap.appendChild(leg);
    return wrap;
  }

  root.HVH_CLASSES = {
    DEFAULT_CLASSES: DEFAULT_CLASSES,
    getClasses: getClasses,
    normalizeKlasse: normalizeKlasse,
    buildKlasseField: buildKlasseField
  };

  root.HVH_RATING = {
    calcStationRating: calcStationRating,
    migrateLegacyStars: migrateLegacyStars,
    starsToNote: starsToNote,
    noteLabel: noteLabel,
    starString: starString
  };

  root.HVH_DIFF_TEXTS = DIFF_TEXTS;

  root.HVH_DIFF = {
    LEVEL_META: LEVEL_META,
    injectStyles: injectStyles,
    normalizeLevel: normalizeLevel,
    getTaskLevel: getTaskLevel,
    setTaskLevel: setTaskLevel,
    showFeedback: showFeedback,
    mountLevelBar: mountLevelBar,
    createAntiGuessGuard: createAntiGuessGuard,
    renderTextTaskDiff: renderTextTaskDiff,
    renderStarBreakdown: renderStarBreakdown
  };
})(typeof window !== 'undefined' ? window : globalThis);
