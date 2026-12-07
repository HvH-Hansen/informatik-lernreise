// Google Apps Script Backend für: Lernreise Archipel (Kapitel 0–7 · Mehrklassen-Betrieb 5/6)
// Vollständig rückwärts- & vorwärtskompatibel (erhält bestehende Kinder-Daten, eigene Lehrkraft-Spalten,
// unterstützt 1-5-Sterne-/Notensystem, Dreifachdifferenzierung, Leistungshistorie & Klassen-Übersicht).
// Anleitung: Siehe ANLEITUNG_Google_Sheets_Anbindung.md

var SHEET_NAME = 'Übersicht';
var STATE_SHEET_NAME = 'Spielstaende';
var HISTORY_SHEET_NAME = 'Leistungshistorie';
var CLASS_SUMMARY_SHEET_NAME = 'Klassen-Übersicht';
var STATE_CHUNK_SIZE = 45000; // Sicher unter dem 50.000-Zeichen-Limit pro Google-Sheets-Zelle

var DEFAULT_STATION_LABELS = {
  '0.1': '0.1 Fachbegriffe',
  '0.2': '0.2 Maus & Tastatur',
  '0.3': '0.3 Arbeiten am PC',
  '0.4': '0.4 Textverarbeitung',
  '0.5': '0.5 Infos im Internet',
  '0.6': '0.6 Präsentation',
  '1.1': '1.1 EVA-Prinzip',
  '1.2': '1.2 PC-Bauteile',
  '1.3': '1.3 Hard- & Software',
  '1.4': '1.4 Passwörter',
  '1.5': '1.5 Speichermedien',
  '1.6': '1.6 Dateimanager',
  '1.7': '1.7 Kapitel-Check'
};

var STATE_HEADERS = ['Schüler-ID', 'Aktualisiert', 'Spielstand (JSON)'];
var HISTORY_HEADERS = [
  'Zeitstempel', 'Schüler-ID', 'Klasse', 'Vorname', 'Initial',
  'Stempel', 'Sterne', 'Ø Note (1–5)', 'Niveau-Mix',
  'Lösungshilfen', 'Rate-Warnungen', 'Stationen-Stand'
];
var DIAGNOSTIC_COLS = ['Ø Note (1–5)', 'Niveau-Mix', 'Diagnostik'];

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('HvH Lernreise')
      .addItem('Klassen-Übersicht aktualisieren / prüfen', 'ensureClassOverviewSheetMenu')
      .addToUi();
  } catch (e) {}
}

function ensureClassOverviewSheetMenu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overview = ss.getSheetByName(SHEET_NAME);
  if (!overview) return;
  var lastCol = Math.max(1, overview.getLastColumn());
  var headers = overview.getRange(1, 1, 1, lastCol).getValues()[0];
  var colMap = {};
  for (var i = 0; i < headers.length; i++) {
    var ht = String(headers[i] || '').trim();
    if (ht) colMap[ht] = i;
  }
  ensureClassOverviewSheet(ss, { colMap: colMap }, true);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeKlasse(klasse) {
  return String(klasse || '')
    .replace(/klasse/gi, '')
    .replace(/[\s.]+/g, '')
    .trim()
    .toLowerCase();
}

function normalizeId(klasse, vorname, initial) {
  return (normalizeKlasse(klasse) + '|' + String(vorname || '').trim() + '|' + String(initial || '').trim()).toLowerCase();
}

function compareStationId(a, b) {
  var pa = String(a || '').split('.');
  var pb = String(b || '').split('.');
  var majA = parseInt(pa[0], 10);
  var majB = parseInt(pb[0], 10);
  var minA = parseInt(pa[1], 10);
  var minB = parseInt(pb[1], 10);
  if (!isNaN(majA) && !isNaN(majB) && majA !== majB) return majA - majB;
  if (!isNaN(minA) && !isNaN(minB) && minA !== minB) return minA - minB;
  return String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0;
}

function extractStationIdFromHeader(headerText) {
  var m = String(headerText || '').trim().match(/^(\d+\.\d+)(?:\s|$)/);
  return m ? m[1] : null;
}

function colToLetter(col1Based) {
  var temp, letter = '';
  var col = col1Based;
  while (col > 0) {
    temp = (col - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    col = (col - temp - 1) / 26;
  }
  return letter;
}

function collectStationCatalog(existingSnap, incomingData, existingHeaders) {
  var seen = {};
  var labels = {};
  var id;

  var defKeys = Object.keys(DEFAULT_STATION_LABELS);
  for (var i = 0; i < defKeys.length; i++) {
    id = defKeys[i];
    seen[id] = true;
    labels[id] = DEFAULT_STATION_LABELS[id];
  }

  if (Array.isArray(existingHeaders)) {
    for (var h = 0; h < existingHeaders.length; h++) {
      var hText = String(existingHeaders[h] || '').trim();
      var hid = extractStationIdFromHeader(hText);
      if (hid) {
        seen[hid] = true;
        if (!labels[hid]) labels[hid] = hText;
      }
    }
  }

  if (existingSnap && existingSnap.stations) {
    var exKeys = Object.keys(existingSnap.stations);
    for (var j = 0; j < exKeys.length; j++) {
      id = String(exKeys[j]);
      seen[id] = true;
      if (!labels[id]) labels[id] = id;
    }
  }

  if (existingSnap && existingSnap.summaries) {
    var sumKeys = Object.keys(existingSnap.summaries);
    for (var k = 0; k < sumKeys.length; k++) {
      id = String(sumKeys[k]);
      seen[id] = true;
      if (!labels[id]) labels[id] = id;
    }
  }

  var einheiten = (incomingData && Array.isArray(incomingData.einheiten)) ? incomingData.einheiten : [];
  for (var m = 0; m < einheiten.length; m++) {
    var u = einheiten[m];
    if (u && u.id) {
      id = String(u.id).trim();
      seen[id] = true;
      if (!labels[id]) {
        var namePart = String(u.ort || u.titel || '').trim();
        labels[id] = namePart ? (id + ' ' + namePart).slice(0, 36) : id;
      }
    }
  }

  var ids = Object.keys(seen).sort(compareStationId);
  return { ids: ids, labels: labels };
}

function styleHeaderRange(range) {
  range
    .setFontWeight('bold')
    .setFontColor('#ffffff')
    .setBackground('#15303f')
    .setVerticalAlignment('middle');
}

function ensureOverviewSchema(ss, stationIds, labelMap) {
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    var initialHeaders = ['Schüler-ID', 'Klasse', 'Vorname', 'Initial', 'Stempel', 'Sterne'];
    for (var d = 0; d < DIAGNOSTIC_COLS.length; d++) {
      initialHeaders.push(DIAGNOSTIC_COLS[d]);
    }
    for (var i = 0; i < stationIds.length; i++) {
      initialHeaders.push(labelMap[stationIds[i]] || stationIds[i]);
    }
    initialHeaders.push('Abzeichen', 'Letzte Abgabe', 'Rohdaten (JSON)');

    sheet.appendRow(initialHeaders);
    var headerRange = sheet.getRange(1, 1, 1, initialHeaders.length);
    styleHeaderRange(headerRange);
    sheet.setFrozenRows(1);
    headerRange.createFilter();
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(2, 70);
    sheet.setColumnWidth(3, 120);
    sheet.setColumnWidth(4, 70);
    sheet.setColumnWidth(5, 85);
    sheet.setColumnWidth(6, 90);
    sheet.setColumnWidth(7, 95);
    sheet.setColumnWidth(8, 125);
    sheet.setColumnWidth(9, 190);
    for (var c = 10; c <= 9 + stationIds.length; c++) sheet.setColumnWidth(c, 175);
    sheet.setColumnWidth(10 + stationIds.length, 190);
    sheet.setColumnWidth(11 + stationIds.length, 165);
    sheet.setColumnWidth(12 + stationIds.length, 220);
  } else {
    var lastCol = Math.max(1, sheet.getLastColumn());
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var presentHeaders = {};
    var sternePos1Based = -1;
    var firstStationPos1Based = -1;

    for (var hi = 0; hi < headers.length; hi++) {
      var ht = String(headers[hi] || '').trim();
      if (ht) presentHeaders[ht] = true;
      if (ht === 'Sterne') sternePos1Based = hi + 1;
      if (firstStationPos1Based < 0 && extractStationIdFromHeader(ht)) firstStationPos1Based = hi + 1;
    }

    var missingDiag = [];
    for (var di = 0; di < DIAGNOSTIC_COLS.length; di++) {
      if (!presentHeaders[DIAGNOSTIC_COLS[di]]) missingDiag.push(DIAGNOSTIC_COLS[di]);
    }
    if (missingDiag.length > 0) {
      var diagInsertAt = firstStationPos1Based > 0 ? firstStationPos1Based : (sternePos1Based > 0 ? sternePos1Based + 1 : lastCol + 1);
      if (diagInsertAt <= lastCol) {
        sheet.insertColumnsBefore(diagInsertAt, missingDiag.length);
      }
      var diagRange = sheet.getRange(1, diagInsertAt, 1, missingDiag.length);
      diagRange.setValues([missingDiag]);
      styleHeaderRange(diagRange);
      for (var dc = 0; dc < missingDiag.length; dc++) {
        sheet.setColumnWidth(diagInsertAt + dc, dc === 2 ? 190 : 115);
      }
    }

    lastCol = Math.max(1, sheet.getLastColumn());
    headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var presentStations = {};
    var abzeichenPos1Based = -1;

    for (var hj = 0; hj < headers.length; hj++) {
      var htj = String(headers[hj] || '').trim();
      var sid = extractStationIdFromHeader(htj);
      if (sid) presentStations[sid] = true;
      if (htj === 'Abzeichen') abzeichenPos1Based = hj + 1;
    }

    var missingLabels = [];
    for (var si = 0; si < stationIds.length; si++) {
      var stId = stationIds[si];
      if (!presentStations[stId]) {
        missingLabels.push(labelMap[stId] || stId);
      }
    }

    if (missingLabels.length > 0) {
      var insertAt = abzeichenPos1Based > 0 ? abzeichenPos1Based : (lastCol + 1);
      if (insertAt <= lastCol) {
        sheet.insertColumnsBefore(insertAt, missingLabels.length);
      }
      var newRange = sheet.getRange(1, insertAt, 1, missingLabels.length);
      newRange.setValues([missingLabels]);
      styleHeaderRange(newRange);
      for (var mc = 0; mc < missingLabels.length; mc++) {
        sheet.setColumnWidth(insertAt + mc, 175);
      }
    }
  }

  var finalLastCol = Math.max(1, sheet.getLastColumn());
  var finalHeaders = sheet.getRange(1, 1, 1, finalLastCol).getValues()[0];
  var colMap = {};
  var stationColMap = {};
  for (var fc = 0; fc < finalHeaders.length; fc++) {
    var colTitle = String(finalHeaders[fc] || '').trim();
    if (colTitle) colMap[colTitle] = fc;
    var colSid = extractStationIdFromHeader(colTitle);
    if (colSid) stationColMap[colSid] = fc;
  }

  return {
    sheet: sheet,
    totalCols: finalLastCol,
    colMap: colMap,
    stationColMap: stationColMap
  };
}

function ensureStateSheet(ss) {
  var sheet = ss.getSheetByName(STATE_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(STATE_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(STATE_HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, STATE_HEADERS.length);
    styleHeaderRange(headerRange);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 180);
    sheet.setColumnWidth(2, 165);
    sheet.setColumnWidth(3, 360);
  }
  return sheet;
}

function ensureHistorySheet(ss) {
  var sheet = ss.getSheetByName(HISTORY_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(HISTORY_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HISTORY_HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HISTORY_HEADERS.length);
    styleHeaderRange(headerRange);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 155);
    sheet.setColumnWidth(3, 65);
    sheet.setColumnWidth(4, 115);
    sheet.setColumnWidth(5, 65);
    sheet.setColumnWidth(6, 85);
    sheet.setColumnWidth(7, 85);
    sheet.setColumnWidth(8, 95);
    sheet.setColumnWidth(9, 125);
    sheet.setColumnWidth(10, 95);
    sheet.setColumnWidth(11, 105);
    sheet.setColumnWidth(12, 340);
  }
  return sheet;
}

function ensureClassOverviewSheet(ss, overviewSchema, forceRefresh) {
  var sheet = ss.getSheetByName(CLASS_SUMMARY_SHEET_NAME);
  var isNew = false;
  if (!sheet) {
    sheet = ss.insertSheet(CLASS_SUMMARY_SHEET_NAME);
    isNew = true;
  }
  if (!isNew && sheet.getLastRow() > 0 && !forceRefresh) {
    return sheet;
  }
  var headers = ['Klasse', 'Lernende (Anzahl)', 'Ø Note (1–5)', 'Hinweis'];
  if (sheet.getLastRow() === 0 || forceRefresh) {
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
    } else {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
    var hRange = sheet.getRange(1, 1, 1, headers.length);
    styleHeaderRange(hRange);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 110);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 130);
    sheet.setColumnWidth(4, 340);

    var colMap = (overviewSchema && overviewSchema.colMap) ? overviewSchema.colMap : {};
    var klLetter = colToLetter((colMap['Klasse'] != null ? colMap['Klasse'] : 1) + 1);
    var noteLetter = colToLetter((colMap['Ø Note (1–5)'] != null ? colMap['Ø Note (1–5)'] : 6) + 1);

    if (typeof sheet.getRange(2, 1).setFormula === 'function') {
      sheet.getRange(2, 1).setFormula('=IFERROR(SORT(UNIQUE(FILTER(\'' + SHEET_NAME + '\'!' + klLetter + '2:' + klLetter + ', \'' + SHEET_NAME + '\'!' + klLetter + '2:' + klLetter + '<>""))), "")');
      var formulas = [];
      for (var r = 2; r <= 20; r++) {
        formulas.push([
          '=IF(A' + r + '="", "", COUNTIF(\'' + SHEET_NAME + '\'!$' + klLetter + '$2:$' + klLetter + ', A' + r + '))',
          '=IF(A' + r + '="", "", IFERROR(ROUND(AVERAGEIF(\'' + SHEET_NAME + '\'!$' + klLetter + '$2:$' + klLetter + ', A' + r + ', \'' + SHEET_NAME + '\'!$' + noteLetter + '$2:$' + noteLetter + '), 2), ""))'
        ]);
      }
      sheet.getRange(2, 2, formulas.length, 2).setFormulas(formulas);
    }
    sheet.getRange(2, 4, 1, 1).setValues([['Live-Auswertung aus „Übersicht“. Tipp: Für eigene Klassen Filteransichten nutzen.']]);
  }
  return sheet;
}

function findRowById(sheet, id) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  var idCol = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var r = 0; r < idCol.length; r++) {
    if (String(idCol[r][0]).trim().toLowerCase() === id) {
      return r + 2;
    }
  }
  return -1;
}

function loadSnapshotById(ss, id) {
  var stateSheet = ss.getSheetByName(STATE_SHEET_NAME);
  if (!stateSheet) {
    return { ok: true, found: false, schuelerId: id };
  }
  var rowIdx = findRowById(stateSheet, id);
  if (rowIdx < 0) {
    return { ok: true, found: false, schuelerId: id };
  }
  var width = Math.max(3, stateSheet.getLastColumn());
  var row = stateSheet.getRange(rowIdx, 1, 1, width).getValues()[0];
  var joined = '';
  for (var c = 2; c < row.length; c++) {
    if (row[c] !== null && row[c] !== undefined && String(row[c]) !== '') {
      joined += String(row[c]);
    }
  }
  var snapshot = null;
  try {
    snapshot = JSON.parse(joined);
  } catch (err) {
    return { ok: true, found: false, schuelerId: id };
  }
  return {
    ok: true,
    found: true,
    schuelerId: id,
    updatedAt: row[1],
    snapshot: snapshot
  };
}

function doGet(e) {
  try {
    if (e && e.parameter && e.parameter.action === 'load' && e.parameter.id) {
      var id = String(e.parameter.id).trim().toLowerCase();
      if (!id) return jsonResponse({ ok: false, error: 'Keine Schüler-ID angegeben' });
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      return jsonResponse(loadSnapshotById(ss, id));
    }
    return jsonResponse({
      ok: true,
      service: 'Lernreise Archipel (Kapitel 0–7 · Klassen 5/6)',
      schemaVersion: 4,
      starScale: 5,
      totalChaptersPlanned: 8,
      status: 'aktiv',
      supportsLoad: true,
      supportsHistory: true,
      dynamicChapters: true
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function countStationTasks(raw) {
  if (!raw || !raw.tasks) return 0;
  var n = 0;
  var keys = Object.keys(raw.tasks);
  for (var i = 0; i < keys.length; i++) {
    var t = raw.tasks[keys[i]];
    if (t && t.status && t.status !== 'offen') n++;
  }
  return n;
}

function countSnapshotProgress(snap) {
  if (!snap) return 0;
  var total = 0;
  if (snap.stations) {
    var stKeys = Object.keys(snap.stations);
    for (var i = 0; i < stKeys.length; i++) {
      total += countStationTasks(snap.stations[stKeys[i]]);
    }
  } else if (Array.isArray(snap.einheiten)) {
    for (var j = 0; j < snap.einheiten.length; j++) {
      total += countStationTasks(snap.einheiten[j].roh_stand);
    }
  }
  return total;
}

function savedTimeMs(raw) {
  if (!raw || !raw.lastSavedAt) return 0;
  var ms = new Date(raw.lastSavedAt).getTime();
  return isNaN(ms) ? 0 : ms;
}

function migrateLegacyStars(oldStars, pctAuto) {
  var s = Number(oldStars || 0);
  var p = Number(pctAuto || 0);
  if (s <= 0) return 0;
  if (s >= 3) return p >= 90 ? 5 : 4;
  if (s === 2) return p >= 80 ? 4 : 3;
  return p >= 65 ? 3 : 2;
}

function normalizeSummaryStars(sumObj, clientScale) {
  if (!sumObj) return sumObj;
  var is5 = clientScale === 5 || Number(sumObj.sterne_max) === 5;
  var stars = Number(sumObj.sterne || 0);
  var pct = Number(sumObj.punkte_prozent || 0);
  if (!is5) {
    stars = migrateLegacyStars(stars, pct);
  }
  if (stars > 5) stars = 5;
  if (stars < 0) stars = 0;
  sumObj.sterne = stars;
  sumObj.sterne_max = 5;
  if (sumObj.note == null && stars > 0) {
    sumObj.note = Math.max(1, 6 - Math.round(stars));
  }
  return sumObj;
}

function dominantLevelChar(niveaus) {
  if (!niveaus) return '';
  var e = Number(niveaus.einsteiger || 0);
  var s = Number(niveaus.standard || 0);
  var p = Number(niveaus.profi || 0);
  if (p > 0 && p >= s && p >= e) return 'P';
  if (e > s && e >= p) return 'E';
  if (s > 0) return 'S';
  return '';
}

function formatStation(u) {
  if (!u) return '○ 0/0';
  var done = Number(u.pflicht_erledigt || 0);
  var total = Number(u.pflicht_gesamt || 0);
  var pct = Number(u.qualitaet_prozent != null ? u.qualitaet_prozent : (u.punkte_prozent || 0));
  var stars = Number(u.sterne || 0);
  if (u.status === 'done' || (total > 0 && done >= total)) {
    var starStr = '';
    for (var i = 0; i < stars; i++) starStr += '⭐';
    var noteTag = u.note ? ('N' + u.note) : '';
    var lvTag = dominantLevelChar(u.niveaus);
    var suffix = (noteTag || lvTag) ? (' (' + [noteTag, lvTag].filter(Boolean).join('·') + ')') : '';
    return '✓ ' + done + '/' + total + ' · ' + pct + '% · ' + (starStr || '☆') + suffix;
  }
  if (u.status === 'started' || done > 0) {
    return '◐ ' + done + '/' + total + ' · ' + pct + '%';
  }
  return '○ 0/' + total;
}

function mergeSnapshots(existingSnap, incomingData, stationIds) {
  var unitMap = {};
  var einheiten = Array.isArray(incomingData.einheiten) ? incomingData.einheiten : [];
  var incScale = incomingData.starScale === 5 ? 5 : 3;
  for (var i = 0; i < einheiten.length; i++) {
    if (einheiten[i] && einheiten[i].id) {
      unitMap[String(einheiten[i].id)] = einheiten[i];
    }
  }

  var existingStations = (existingSnap && existingSnap.stations) ? existingSnap.stations : {};
  var existingSummaries = (existingSnap && existingSnap.summaries) ? existingSnap.summaries : {};

  var mergedStations = {};
  var mergedSummaries = {};

  for (var sIdx = 0; sIdx < stationIds.length; sIdx++) {
    var stId = stationIds[sIdx];
    var incU = unitMap[stId] || null;
    var incRaw = incU && incU.roh_stand ? incU.roh_stand : null;
    var incSum = incU ? normalizeSummaryStars({
      id: stId,
      status: incU.status || 'open',
      sterne: Number(incU.sterne || 0),
      sterne_max: Number(incU.sterne_max || incScale),
      note: incU.note != null ? Number(incU.note) : null,
      qualitaet_prozent: incU.qualitaet_prozent != null ? Number(incU.qualitaet_prozent) : null,
      niveaus: incU.niveaus || null,
      rate_warnungen: Number(incU.rate_warnungen || 0),
      loesungshilfen: Number(incU.loesungshilfen || 0),
      pflicht_erledigt: Number(incU.pflicht_erledigt || 0),
      pflicht_gesamt: Number(incU.pflicht_gesamt || 0),
      zusatz_erledigt: Number(incU.zusatz_erledigt || 0),
      punkte_prozent: Number(incU.punkte_prozent || 0)
    }, incScale) : null;

    var exRaw = existingStations[stId] || null;
    var exSum = existingSummaries[stId]
      ? normalizeSummaryStars(JSON.parse(JSON.stringify(existingSummaries[stId])), existingSummaries[stId].sterne_max === 5 ? 5 : 3)
      : null;

    var incCnt = countStationTasks(incRaw);
    var exCnt = countStationTasks(exRaw);
    var incMs = savedTimeMs(incRaw);
    var exMs = savedTimeMs(exRaw);

    var useIncoming = false;
    if (incCnt > exCnt) {
      useIncoming = true;
    } else if (incCnt === exCnt) {
      if (incCnt > 0) {
        useIncoming = incMs >= exMs;
      } else if (!exRaw) {
        useIncoming = true;
      }
    }

    if (useIncoming) {
      if (incRaw) mergedStations[stId] = incRaw;
      if (incSum) mergedSummaries[stId] = incSum;
      else if (exSum) mergedSummaries[stId] = exSum;
    } else {
      if (exRaw) mergedStations[stId] = exRaw;
      if (exSum) mergedSummaries[stId] = exSum;
      else if (incSum) mergedSummaries[stId] = incSum;
    }
  }

  var stempel = 0;
  var sterne = 0;
  var noteSum = 0;
  var noteCnt = 0;
  var qualSum = 0;
  var qualCnt = 0;
  var lvE = 0, lvS = 0, lvP = 0;
  var totalGuesses = 0;
  var totalSolutions = 0;
  var anyStarted = false;
  var anyLaterChapterStarted = false;
  var chapterTotals = {};
  var chapterDone = {};
  var badges = [];
  var badgeSeen = {};

  function addBadge(b) {
    if (b && !badgeSeen[b]) {
      badgeSeen[b] = true;
      badges.push(b);
    }
  }

  for (var bIdx = 0; bIdx < stationIds.length; bIdx++) {
    var id = stationIds[bIdx];
    var chap = String(id).split('.')[0];
    chapterTotals[chap] = (chapterTotals[chap] || 0) + 1;
    var sm = mergedSummaries[id];
    if (!sm) continue;
    if (sm.status !== 'open' || sm.pflicht_erledigt > 0) {
      anyStarted = true;
      if (chap !== '0') anyLaterChapterStarted = true;
    }
    sterne += Number(sm.sterne || 0);
    totalGuesses += Number(sm.rate_warnungen || 0);
    totalSolutions += Number(sm.loesungshilfen || 0);
    if (sm.niveaus) {
      lvE += Number(sm.niveaus.einsteiger || 0);
      lvS += Number(sm.niveaus.standard || 0);
      lvP += Number(sm.niveaus.profi || 0);
    }
    var isDone = sm.status === 'done' || (sm.pflicht_gesamt > 0 && sm.pflicht_erledigt >= sm.pflicht_gesamt);
    if (isDone) {
      stempel++;
      chapterDone[chap] = (chapterDone[chap] || 0) + 1;
      addBadge('s' + id.replace('.', ''));
      if (sm.note != null) { noteSum += Number(sm.note); noteCnt++; }
      var qv = sm.qualitaet_prozent != null ? Number(sm.qualitaet_prozent) : Number(sm.punkte_prozent || 0);
      qualSum += qv; qualCnt++;
    }
  }

  if (anyStarted) {
    badgeSeen.start = true;
    badges.unshift('start');
  }
  var chapters = Object.keys(chapterTotals).sort();
  for (var cIdx = 0; cIdx < chapters.length; cIdx++) {
    var ch = chapters[cIdx];
    if (chapterTotals[ch] > 0 && chapterDone[ch] === chapterTotals[ch]) {
      addBadge(ch === '0' ? 'master' : ('master' + ch));
    }
    if (ch === '1' && (anyLaterChapterStarted || (chapterDone['1'] || 0) > 0)) {
      addBadge('sail');
    }
  }
  if (stationIds.length > 0 && stempel === stationIds.length) addBadge('grandmaster');

  var incBadges = (incomingData.zusammenfassung && Array.isArray(incomingData.zusammenfassung.abzeichen))
    ? incomingData.zusammenfassung.abzeichen : [];
  for (var ib = 0; ib < incBadges.length; ib++) addBadge(String(incBadges[ib]));

  var mergedMeta = (incomingData.meta && typeof incomingData.meta === 'object')
    ? incomingData.meta
    : ((existingSnap && existingSnap.meta) ? existingSnap.meta : null);

  var avgNote = noteCnt > 0 ? Math.round((noteSum / noteCnt) * 100) / 100 : null;
  var avgQual = qualCnt > 0 ? Math.round(qualSum / qualCnt) : 0;
  var niveauMixStr = 'E:' + lvE + ' · S:' + lvS + ' · P:' + lvP;
  var diagnostikStr = 'Ø ' + avgQual + '% · ' + totalSolutions + ' Hilfen · ' + totalGuesses + ' Rate-Warn.';

  return {
    snapshot: {
      starScale: 5,
      schueler: incomingData.schueler,
      begleiter: incomingData.begleiter || (existingSnap && existingSnap.begleiter) || 'fuchs',
      meta: mergedMeta,
      gespeichert: incomingData.gespeichert || new Date().toISOString(),
      stations: mergedStations,
      summaries: mergedSummaries,
      abzeichen: badges
    },
    stempel: stempel,
    stempelMax: stationIds.length,
    sterne: sterne,
    sterneMax: stationIds.length * 5,
    avgNote: avgNote,
    avgQual: avgQual,
    niveauMixStr: niveauMixStr,
    diagnostikStr: diagnostikStr,
    totalGuesses: totalGuesses,
    totalSolutions: totalSolutions,
    abzeichen: badges
  };
}

function serializeSnapshotForStorage(snap) {
  var str = JSON.stringify(snap);
  if (str.length <= STATE_CHUNK_SIZE) return str;

  var copy = JSON.parse(str);
  var keys = Object.keys(copy.stations || {});
  for (var i = 0; i < keys.length; i++) {
    var st = copy.stations[keys[i]];
    if (st) {
      delete st.idle;
      delete st.stationSec;
      delete st.exports;
      delete st.infoSeen;
    }
  }
  return JSON.stringify(copy);
}

function writeSnapshotChunks(stateSheet, stateRowIdx, schuelerId, nowStr, jsonStr) {
  var chunks = [];
  for (var pos = 0; pos < jsonStr.length; pos += STATE_CHUNK_SIZE) {
    chunks.push(jsonStr.slice(pos, pos + STATE_CHUNK_SIZE));
  }
  if (chunks.length === 0) chunks.push('{}');

  var neededCols = 2 + chunks.length;
  var curCols = Math.max(stateSheet.getLastColumn(), 3);
  if (neededCols > curCols) {
    var newHeaders = [];
    for (var hc = curCols + 1; hc <= neededCols; hc++) {
      newHeaders.push('Spielstand Teil ' + (hc - 2));
    }
    var hRange = stateSheet.getRange(1, curCols + 1, 1, newHeaders.length);
    hRange.setValues([newHeaders]);
    styleHeaderRange(hRange);
    for (var w = curCols + 1; w <= neededCols; w++) stateSheet.setColumnWidth(w, 360);
    curCols = neededCols;
  }

  var rowBuf = new Array(curCols);
  rowBuf[0] = schuelerId;
  rowBuf[1] = nowStr;
  for (var ci = 2; ci < curCols; ci++) {
    rowBuf[ci] = (ci - 2 < chunks.length) ? chunks[ci - 2] : '';
  }

  if (stateRowIdx > 0) {
    stateSheet.getRange(stateRowIdx, 1, 1, rowBuf.length).setValues([rowBuf]);
  } else {
    stateSheet.appendRow(rowBuf);
  }
}

function appendHistoryIfChanged(ss, schuelerId, klasse, vorname, initial, nowStr, merged, stationIds) {
  var histSheet = ensureHistorySheet(ss);
  var stempelStr = merged.stempel + ' / ' + merged.stempelMax;
  var sterneStr = merged.sterne + ' / ' + merged.sterneMax;
  var noteVal = merged.avgNote != null ? merged.avgNote : '';
  var sumMap = merged.snapshot.summaries || {};
  var doneParts = [];
  for (var i = 0; i < stationIds.length; i++) {
    var stId = stationIds[i];
    var u = sumMap[stId];
    if (u && (u.status === 'done' || u.status === 'started' || Number(u.pflicht_erledigt || 0) > 0)) {
      doneParts.push(stId + ':' + (u.pflicht_erledigt || 0) + '/' + (u.pflicht_gesamt || 0) + '(' + (u.sterne || 0) + '★)');
    }
  }
  var stationStand = doneParts.join(', ');

  var lastRow = histSheet.getLastRow();
  if (lastRow >= 2) {
    var scanCount = Math.min(80, lastRow - 1);
    var startRow = lastRow - scanCount + 1;
    var recent = histSheet.getRange(startRow, 1, scanCount, HISTORY_HEADERS.length).getValues();
    for (var r = recent.length - 1; r >= 0; r--) {
      if (String(recent[r][1]).trim().toLowerCase() === schuelerId) {
        var same = String(recent[r][5]) === stempelStr &&
          String(recent[r][6]) === sterneStr &&
          String(recent[r][7]) === String(noteVal) &&
          String(recent[r][8]) === merged.niveauMixStr &&
          Number(recent[r][9] || 0) === merged.totalSolutions &&
          Number(recent[r][10] || 0) === merged.totalGuesses &&
          String(recent[r][11]) === stationStand;
        if (same) return false;
        break;
      }
    }
  }

  histSheet.appendRow([
    nowStr, schuelerId, klasse, vorname, initial,
    stempelStr, sterneStr, noteVal, merged.niveauMixStr,
    merged.totalSolutions, merged.totalGuesses, stationStand
  ]);
  return true;
}

function buildCompactRawJson(merged) {
  var str = JSON.stringify({
    starScale: 5,
    schueler: merged.snapshot.schueler,
    gespeichert: merged.snapshot.gespeichert,
    stempel: merged.stempel,
    sterne: merged.sterne,
    avgNote: merged.avgNote,
    summaries: merged.snapshot.summaries
  });
  if (str.length > 48000) str = str.slice(0, 48000) + '…';
  return str;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Keine Daten empfangen' });
    }
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data && data.action === 'load' && data.id) {
      return jsonResponse(loadSnapshotById(ss, String(data.id).trim().toLowerCase()));
    }

    var s = data.schueler || {};
    var klasse = normalizeKlasse(s.klasse);
    var vorname = String(s.vorname || '').trim();
    var initial = String(s.initial || '').trim().toUpperCase();

    if (!klasse || !vorname || !initial) {
      return jsonResponse({ ok: false, error: 'Unvollständige Schülerdaten' });
    }

    var schuelerId = normalizeId(klasse, vorname, initial);
    var stateSheet = ensureStateSheet(ss);
    var existingRes = loadSnapshotById(ss, schuelerId);
    var existingSnap = existingRes.found ? existingRes.snapshot : null;

    var existingCount = countSnapshotProgress(existingSnap);
    var incomingCount = countSnapshotProgress(data);
    if (existingCount > 0 && incomingCount === 0) {
      return jsonResponse({
        ok: true,
        skippedEmpty: true,
        schuelerId: schuelerId
      });
    }

    var existingOverview = ss.getSheetByName(SHEET_NAME);
    var existingHeaders = (existingOverview && existingOverview.getLastRow() >= 1)
      ? existingOverview.getRange(1, 1, 1, Math.max(1, existingOverview.getLastColumn())).getValues()[0]
      : [];
    var catalog = collectStationCatalog(existingSnap, data, existingHeaders);
    var merged = mergeSnapshots(existingSnap, data, catalog.ids);
    var nowStr = Utilities.formatDate(new Date(), 'Europe/Berlin', 'dd.MM.yyyy HH:mm:ss');

    var snapJson = serializeSnapshotForStorage(merged.snapshot);
    var stateRowIdx = findRowById(stateSheet, schuelerId);
    writeSnapshotChunks(stateSheet, stateRowIdx, schuelerId, nowStr, snapJson);

    var schema = ensureOverviewSchema(ss, catalog.ids, catalog.labels);
    ensureClassOverviewSheet(ss, schema, false);
    var overviewSheet = schema.sheet;
    var targetRow = findRowById(overviewSheet, schuelerId);
    var rowBuf;
    if (targetRow > 0) {
      rowBuf = overviewSheet.getRange(targetRow, 1, 1, schema.totalCols).getValues()[0];
    } else {
      rowBuf = new Array(schema.totalCols);
      for (var zi = 0; zi < schema.totalCols; zi++) rowBuf[zi] = '';
    }

    function putCol(name, val) {
      if (Object.prototype.hasOwnProperty.call(schema.colMap, name)) {
        rowBuf[schema.colMap[name]] = val;
      }
    }

    putCol('Schüler-ID', schuelerId);
    putCol('Klasse', klasse);
    putCol('Vorname', vorname);
    putCol('Initial', initial);
    putCol('Stempel', merged.stempel + ' / ' + merged.stempelMax);
    putCol('Sterne', merged.sterne + ' / ' + merged.sterneMax);
    putCol('Ø Note (1–5)', merged.avgNote != null ? merged.avgNote : '');
    putCol('Niveau-Mix', merged.niveauMixStr);
    putCol('Diagnostik', merged.diagnostikStr);

    var sumMap = merged.snapshot.summaries || {};
    for (var si = 0; si < catalog.ids.length; si++) {
      var stId = catalog.ids[si];
      if (Object.prototype.hasOwnProperty.call(schema.stationColMap, stId)) {
        rowBuf[schema.stationColMap[stId]] = formatStation(sumMap[stId]);
      }
    }

    putCol('Abzeichen', merged.abzeichen.join(', '));
    putCol('Letzte Abgabe', nowStr);
    putCol('Rohdaten (JSON)', buildCompactRawJson(merged));

    var updated = false;
    if (targetRow > 0) {
      overviewSheet.getRange(targetRow, 1, 1, rowBuf.length).setValues([rowBuf]);
      updated = true;
    } else {
      overviewSheet.appendRow(rowBuf);
    }

    appendHistoryIfChanged(ss, schuelerId, klasse, vorname, initial, nowStr, merged, catalog.ids);

    return jsonResponse({
      ok: true,
      updated: updated,
      schuelerId: schuelerId,
      timestamp: nowStr,
      stationsCount: catalog.ids.length
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
