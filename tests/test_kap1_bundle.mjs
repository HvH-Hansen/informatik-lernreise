import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const kap1Src = fs.readFileSync(path.join(ROOT, 'kap1_lessons.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const configJs = fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8');
const codeGs = fs.readFileSync(path.join(ROOT, 'google_apps_script', 'Code.gs'), 'utf8');
const buildPy = fs.readFileSync(path.join(ROOT, 'scripts', 'build_packages.py'), 'utf8');
const servePy = fs.readFileSync(path.join(ROOT, 'scripts', 'serve_local.py'), 'utf8');

// 1. #pc00-bundle intact (0.1..0.6)
const bundleMatch = indexHtml.match(/<script type="application\/json" id="pc00-bundle">([\s\S]*?)<\/script>/);
assert.ok(bundleMatch, '#pc00-bundle script block must exist');
const bundle = JSON.parse(bundleMatch[1]);
assert.deepEqual(Object.keys(bundle), ['0.1', '0.2', '0.3', '0.4', '0.5', '0.6']);
for (const k of Object.keys(bundle)) {
  assert.ok(bundle[k].includes('<!doctype html>'), `Kap 0 lesson ${k} must be HTML`);
}

// 2. Hub script syntax check (parse with vm.Script) & config.js live URL check
const hubScriptStart = indexHtml.indexOf('<script src="kap1_lessons.js');
assert.ok(hubScriptStart > 0, 'index.html must include kap1_lessons.js');
const hubMainScriptMatch = indexHtml.slice(hubScriptStart).match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/);
assert.ok(hubMainScriptMatch, 'Hub main script block must exist');
new vm.Script(hubMainScriptMatch[1], { filename: 'index.html#hub-script' });
assert.match(configJs, /https:\/\/script\.google\.com\/macros\/s\/[^']+\/exec/, 'Live config.js must keep active Apps Script URL');

// 2b. 8-Chapter Roadmap, Character Evolution, and Calibrated Boat Ranks
const roadmapMd = fs.readFileSync(path.join(ROOT, 'ROADMAP_LERNWELT.md'), 'utf8');
for (let ch = 0; ch <= 7; ch++) {
  assert.ok(roadmapMd.includes(`Kapitel ${ch}`), `ROADMAP_LERNWELT.md must list Kapitel ${ch}`);
  assert.ok(indexHtml.includes(`id:'kap${ch}'`), `index.html WORLD_CHAPTERS must include kap${ch}`);
}
assert.ok(indexHtml.includes('computeCharacterState'), 'index.html must include character evolution');
assert.ok(indexHtml.includes('<svg width="60" height="60" viewBox="0 0 60 60"'), 'Companion SVG must specify explicit 60x60 size for nested map SVG');
assert.ok(indexHtml.includes('Bit-Atoll'), 'index.html must reference Kap 2 Bit-Atoll');
assert.ok(!indexHtml.includes('MAX LVL'), 'Boat must not show premature MAX LVL after Chapter 1');

// 3. Execute kap1_lessons.js in sandbox and verify stations, generated HTML, max scores, and QR codes
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.runInNewContext(kap1Src, sandbox, { filename: 'kap1_lessons.js' });

assert.ok(Array.isArray(Array.from(sandbox.KAP1_STATIONS)), 'KAP1_STATIONS must be an array');
const stations = JSON.parse(JSON.stringify(sandbox.KAP1_STATIONS));
assert.equal(stations.length, 7, 'Must have 7 stations in Kapitel 1');
assert.equal(typeof sandbox.KAP1_BUILD_LESSON, 'function', 'KAP1_BUILD_LESSON must be a function');

const expectedIds = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7'];
assert.deepEqual(stations.map(s => s.id), expectedIds);

const allFoundQRs = new Set();
const expectedQRs = ['38121-22', '38121-23', '38121-24', '38121-25', '38121-26', '38121-27', '38121-28', '38121-29', '38121-30'];

for (const st of stations) {
  (st.qrCodes || []).forEach(q => allFoundQRs.add(q));
  const html = sandbox.KAP1_BUILD_LESSON(st.id, { earnedKap0: true });
  assert.ok(html && html.includes('<!doctype html>'), `Lesson ${st.id} must produce valid HTML`);
  assert.ok(!html.includes('undefined'), `Lesson ${st.id} HTML should not contain stray undefined literals`);

  const innerMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(innerMatches.length >= 1, `Lesson ${st.id} must contain inline runtime script`);
  const runtimeSrc = innerMatches[innerMatches.length - 1][1];
  new vm.Script(runtimeSrc, { filename: `lesson-${st.id}.html` });

  const defMatch = runtimeSrc.match(/const DEF = (\{[\s\S]*?\});\nconst CTX/);
  assert.ok(defMatch, `Lesson ${st.id} DEF JSON must be parseable`);
  const def = JSON.parse(defMatch[1]);
  assert.equal(Object.keys(def.tasks).length, st.tasks.length, `Task count mismatch for ${st.id}`);

  for (const stTask of st.tasks) {
    const dt = def.tasks[stTask.id];
    assert.ok(dt, `Task ${stTask.id} missing in DEF of ${st.id}`);
    assert.equal(dt.max, stTask.max, `Task max mismatch for ${st.id}.${stTask.id}`);

    let computedMax = 0;
    const taskPages = def.pages.filter(p => p.task === stTask.id);
    for (const pg of taskPages) {
      if (pg.buckets && pg.cards) computedMax += pg.cards.length;
      else if (pg.segments) computedMax += pg.segments.filter(seg => typeof seg === 'object').length;
      else if (pg.options) computedMax += 1;
      else if (pg.opts) computedMax += pg.opts.filter(o => o.ok).length;
      if (pg.qr) allFoundQRs.add(pg.qr);
    }
    if (dt.type === 'pflicht' && !taskPages.some(p => p.simKey)) {
      assert.equal(computedMax, dt.max, `Auto-score max mismatch for ${st.id}.${stTask.id}: computed=${computedMax}, declared=${dt.max}`);
    }
  }
}

for (const qr of expectedQRs) {
  assert.ok(allFoundQRs.has(qr), `QR code ${qr} must be included in Kapitel 1`);
}

// 4. Packaging completeness
for (const rel of [
  'scripts/build_packages.py',
  'scripts/serve_local.py',
  'packaging/windows/installer.iss',
  'packaging/windows/install_windows.ps1',
  'packaging/linux/install_linux.sh',
  'packaging/linux/informatik-lernreise-kap0.spec',
  'packaging/linux/PKGBUILD'
]) {
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert.ok(content.includes('kap1_lessons.js'), `${rel} must include kap1_lessons.js`);
}
assert.ok(buildPy.includes('"kap1_lessons.js"') && servePy.includes('kap1_lessons.js'));

// 5. Google Apps Script (Code.gs) in-memory Mock Spreadsheet verification:
//    - Preserves legacy 15-col Kap 0 sheet + custom teacher column
//    - Inserts Kap 1 (1.1..1.7) columns safely before "Abzeichen"
//    - Dynamically adds future Chapter 2 (2.1, 2.2) without Code.gs changes
//    - Old Kap-0-only client never overwrites newer Kap-1/2 data
//    - Multi-chunk snapshots (> 45 KB) round-trip cleanly via doGet?action=load
function createMockSheet(initialRows = []) {
  const rows = initialRows.map(r => r.slice());
  const sheet = {
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((m, r) => Math.max(m, r.length), 0),
    appendRow(arr) { rows.push(arr.slice()); },
    insertColumnsBefore(col1Based, count) {
      const idx = col1Based - 1;
      for (const r of rows) {
        while (r.length < idx) r.push('');
        r.splice(idx, 0, ...Array(count).fill(''));
      }
    },
    setFrozenRows() {},
    setColumnWidth() {},
    getRange(row1, col1, numRows, numCols) {
      const r0 = row1 - 1, c0 = col1 - 1;
      return {
        getValue: () => (rows[r0] && rows[r0][c0] !== undefined ? rows[r0][c0] : ''),
        getValues: () => {
          const out = [];
          for (let r = 0; r < numRows; r++) {
            const line = [];
            for (let c = 0; c < numCols; c++) {
              line.push(rows[r0 + r] && rows[r0 + r][c0 + c] !== undefined ? rows[r0 + r][c0 + c] : '');
            }
            out.push(line);
          }
          return out;
        },
        setValues(vals) {
          for (let r = 0; r < vals.length; r++) {
            while (rows.length <= r0 + r) rows.push([]);
            while (rows[r0 + r].length < c0 + vals[r].length) rows[r0 + r].push('');
            for (let c = 0; c < vals[r].length; c++) {
              rows[r0 + r][c0 + c] = vals[r][c];
            }
          }
          return this;
        },
        setFontWeight() { return this; },
        setFontColor() { return this; },
        setBackground() { return this; },
        setVerticalAlignment() { return this; },
        createFilter() { return this; }
      };
    },
    _rows: rows
  };
  return sheet;
}

const legacyOverview = createMockSheet([
  [
    'Schüler-ID','Klasse','Vorname','Initial','Stempel','Sterne',
    '0.1 Fachbegriffe','0.2 Maus & Tastatur','0.3 Arbeiten am PC','0.4 Textverarbeitung','0.5 Infos im Internet','0.6 Präsentation',
    'Abzeichen','Letzte Abgabe','Rohdaten (JSON)','Lehrkraft-Notiz'
  ],
  [
    '5b|lisa|m','5b','Lisa','M','1 / 6','3 / 18',
    '✓ 5/5 · 100% · ⭐⭐⭐','○ 0/5','○ 0/8','○ 0/5','○ 0/5','○ 0/5',
    'start, s01','27.11.2026 10:00:00','{}','Sehr sorgfältig!'
  ]
]);

const legacySnapLisa = {
  schueler: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
  begleiter: 'fuchs',
  gespeichert: '2026-11-27T09:00:00.000Z',
  stations: {
    '0.1': {
      student: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
      lastSavedAt: '2026-11-27T09:00:00.000Z',
      tasks: { g1: { status: 'erledigt' }, a1: { status: 'erledigt' }, r1: { status: 'erledigt' }, r2: { status: 'erledigt' }, w1: { status: 'erledigt' } }
    }
  },
  summaries: {
    '0.1': { id: '0.1', status: 'done', sterne: 3, pflicht_erledigt: 5, pflicht_gesamt: 5, zusatz_erledigt: 1, punkte_prozent: 100 }
  },
  abzeichen: ['start', 's01']
};

const legacyState = createMockSheet([
  ['Schüler-ID','Aktualisiert','Spielstand (JSON)'],
  ['5b|lisa|m','27.11.2026 10:00:00', JSON.stringify(legacySnapLisa)]
]);

const sheetsMap = { 'Übersicht': legacyOverview, 'Spielstaende': legacyState };
const gasEnv = {
  SpreadsheetApp: {
    getActiveSpreadsheet: () => ({
      getSheetByName: n => sheetsMap[n] || null,
      insertSheet: n => (sheetsMap[n] = createMockSheet([]))
    })
  },
  ContentService: {
    MimeType: { JSON: 'application/json' },
    createTextOutput: txt => ({
      setMimeType: () => ({ getContent: () => txt })
    })
  },
  LockService: {
    getScriptLock: () => ({ waitLock() {}, releaseLock() {} })
  },
  Utilities: {
    formatDate: () => '29.11.2026 17:45:00'
  }
};

vm.runInNewContext(codeGs, gasEnv, { filename: 'google_apps_script/Code.gs' });

// 5a. Post Kap 1 progress for Lisa (without sending 0.1 tasks — must keep existing 0.1 AND custom note!)
const kap1Payload = {
  schueler: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
  begleiter: 'eule',
  meta: { island: 'kap1' },
  einheiten: [
    {
      id: '1.1', ort: 'EVA-Hafen', titel: 'Das EVA-Prinzip', status: 'done', sterne: 2,
      pflicht_erledigt: 4, pflicht_gesamt: 4, zusatz_erledigt: 0, punkte_prozent: 92,
      roh_stand: {
        student: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
        lastSavedAt: '2026-11-29T16:40:00.000Z',
        tasks: { e1: { status: 'erledigt' }, g1: { status: 'erledigt' }, a1: { status: 'erledigt' }, w1: { status: 'erledigt' } }
      }
    }
  ]
};
const res1 = JSON.parse(gasEnv.doPost({ postData: { contents: JSON.stringify(kap1Payload) } }).getContent());
assert.equal(res1.ok, true);
assert.equal(res1.updated, true);

const hdr1 = legacyOverview._rows[0];
const lisaRow1 = legacyOverview._rows[1];
assert.equal(hdr1[hdr1.length - 1], 'Lehrkraft-Notiz', 'Custom teacher column must stay at end');
assert.equal(lisaRow1[hdr1.indexOf('Lehrkraft-Notiz')], 'Sehr sorgfältig!', 'Teacher note must not be overwritten');
assert.ok(hdr1.includes('1.1 EVA-Prinzip') && hdr1.includes('1.7 Kapitel-Check'), 'Kap 1 columns must be auto-inserted');
assert.ok(hdr1.indexOf('1.7 Kapitel-Check') < hdr1.indexOf('Abzeichen'), 'Kap 1 columns must be before Abzeichen');
assert.ok(lisaRow1[hdr1.indexOf('0.1 Fachbegriffe')].startsWith('✓ 5/5'), 'Existing 0.1 progress must be preserved');
assert.ok(lisaRow1[hdr1.indexOf('1.1 EVA-Prinzip')].startsWith('✓ 4/4'), 'New 1.1 progress must be stored');

// 5b. Future Chapter 2 (2.1, 2.2) without changing Code.gs
const kap2Payload = {
  schueler: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
  begleiter: 'eule',
  einheiten: [
    {
      id: '2.1', ort: 'Algorithmen-Bucht', titel: 'Erste Programme', status: 'done', sterne: 3,
      pflicht_erledigt: 3, pflicht_gesamt: 3, zusatz_erledigt: 1, punkte_prozent: 100,
      roh_stand: {
        student: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
        lastSavedAt: '2026-12-10T10:00:00.000Z',
        tasks: { p1: { status: 'erledigt' }, p2: { status: 'erledigt' }, w1: { status: 'erledigt' } }
      }
    }
  ]
};
const res2 = JSON.parse(gasEnv.doPost({ postData: { contents: JSON.stringify(kap2Payload) } }).getContent());
assert.equal(res2.ok, true);
const hdr2 = legacyOverview._rows[0];
assert.ok(hdr2.includes('2.1 Algorithmen-Bucht'), 'Future Kap 2 column must be auto-added');
assert.ok(hdr2.indexOf('2.1 Algorithmen-Bucht') < hdr2.indexOf('Abzeichen'), 'Kap 2 column must be before Abzeichen');
assert.equal(legacyOverview._rows[1][hdr2.indexOf('Lehrkraft-Notiz')], 'Sehr sorgfältig!');

// 5c. Old Kap-0-only client sending stale data must NOT wipe 1.1 or 2.1
const staleKap0Payload = {
  schueler: { klasse: '5b', vorname: 'Lisa', initial: 'M' },
  einheiten: [
    {
      id: '0.1', status: 'done', sterne: 3, pflicht_erledigt: 5, pflicht_gesamt: 5, zusatz_erledigt: 1, punkte_prozent: 100,
      roh_stand: legacySnapLisa.stations['0.1']
    }
  ]
};
gasEnv.doPost({ postData: { contents: JSON.stringify(staleKap0Payload) } });
const loadedAfterStale = JSON.parse(gasEnv.doGet({ parameter: { action: 'load', id: '5b|lisa|m' } }).getContent());
assert.equal(loadedAfterStale.found, true);
assert.ok(loadedAfterStale.snapshot.stations['0.1'], '0.1 preserved');
assert.ok(loadedAfterStale.snapshot.stations['1.1'], '1.1 preserved against stale Kap-0 client');
assert.ok(loadedAfterStale.snapshot.stations['2.1'], '2.1 preserved against stale Kap-0 client');

// 5d. Multi-chunk snapshot (> 45 KB) round-trip
const bigText = 'A'.repeat(52000);
const bigPayload = {
  schueler: { klasse: '6a', vorname: 'Max', initial: 'T' },
  einheiten: [
    {
      id: '1.4', status: 'done', sterne: 3, pflicht_erledigt: 4, pflicht_gesamt: 4, zusatz_erledigt: 1, punkte_prozent: 100,
      roh_stand: {
        student: { klasse: '6a', vorname: 'Max', initial: 'T' },
        lastSavedAt: '2026-11-29T17:00:00.000Z',
        tasks: { p1: { status: 'erledigt' }, w1: { status: 'erledigt', parts: { text: { done: true, text: bigText } } } }
      }
    }
  ]
};
const resBig = JSON.parse(gasEnv.doPost({ postData: { contents: JSON.stringify(bigPayload) } }).getContent());
assert.equal(resBig.ok, true);
assert.ok(legacyState._rows[0].includes('Spielstand Teil 2'), 'Chunk column Spielstand Teil 2 must be created');
const loadedBig = JSON.parse(gasEnv.doGet({ parameter: { action: 'load', id: '6a|max|t' } }).getContent());
assert.equal(loadedBig.found, true);
assert.equal(loadedBig.snapshot.stations['1.4'].tasks.w1.parts.text.text.length, 52000, 'Multi-chunk JSON must round-trip without truncation');

console.log('[PASS] All Kapitel 1 bundle, QR (9/9), packaging, and future-proof Google Sheets migration tests passed!');
