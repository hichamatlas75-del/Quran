import fs from 'node:fs';
import path from 'node:path';
import * as warsh from 'quran-meta/warsh';

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, 'public/data/warsh-mushaf.json');
const ayahs = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

const errors = [];

// 1. Canonical Warsh (Medinan II) total ayah count
if (ayahs.length !== 6214) {
  errors.push(`Expected 6214 ayahs, found ${ayahs.length}`);
}

// 2. Continuous ID, Surah (1..114), and Ayah numbering vs quran-meta/warsh
for (let i = 0; i < ayahs.length; i++) {
  const a = ayahs[i];
  if (a.id !== i + 1) errors.push(`ID mismatch at index ${i}: got ${a.id}`);
  if (!a.txt || a.txt.trim().length < 2) errors.push(`Empty text at id=${a.id}`);
  if (/[٠-٩0-9]/.test(a.txt)) errors.push(`Stray digit inside text at ${a.s}:${a.a}`);
  if (/[\uFB50-\uFDFF\uFE70-\uFEFF\uE000-\uF8FF]/.test(a.txt)) {
    errors.push(`Stray PUA/presentation ligature in text at ${a.s}:${a.a}`);
  }
  if (a.txt.includes('\u00a0')) errors.push(`NBSP (U+00A0) found at ${a.s}:${a.a}`);
  if (a.txt.includes('\uFFFD')) errors.push(`Unicode replacement char found at ${a.s}:${a.a}`);
  if (/^۞/.test(a.txt)) errors.push(`Unstripped leading ۞ at ${a.s}:${a.a}`);
  if (/  /.test(a.txt)) errors.push(`Double space at ${a.s}:${a.a}`);
}

// 3. Verify every Surah's exact ayah count & start/end IDs against quran-meta/warsh
for (let s = 1; s <= 114; s++) {
  const [startId, expectedCount] = warsh.SurahList[s];
  const sAyahs = ayahs.filter((x) => x.s === s);
  if (sAyahs.length !== expectedCount) {
    errors.push(`Surah ${s}: expected ${expectedCount} ayahs, found ${sAyahs.length}`);
  }
  if (sAyahs[0]?.id !== startId || sAyahs[0]?.a !== 1) {
    errors.push(`Surah ${s}: invalid start ayah`);
  }
  for (let idx = 0; idx < sAyahs.length; idx++) {
    if (sAyahs[idx].a !== idx + 1) {
      errors.push(`Surah ${s}: non-contiguous ayah numbering at index ${idx}`);
      break;
    }
  }
}

// 4. Verify all 60 Hizbs, 240 Quarters, 480 Thumns
const hizbSet = new Set(ayahs.map((a) => a.h));
const quarterSet = new Set(ayahs.map((a) => a.r));
const thumnSet = new Set(ayahs.map((a) => a.t));
if (hizbSet.size !== 60) errors.push(`Expected 60 Hizbs, got ${hizbSet.size}`);
if (quarterSet.size !== 240) errors.push(`Expected 240 Quarters, got ${quarterSet.size}`);
if (thumnSet.size !== 480) errors.push(`Expected 480 Thumns, got ${thumnSet.size}`);

for (let q = 1; q <= 240; q++) {
  const expectedStartId = warsh.HizbQuarterList[q];
  const firstInQ = ayahs.find((a) => a.r === q);
  if (!firstInQ || firstInQ.id !== expectedStartId) {
    errors.push(`Quarter ${q}: expected start id=${expectedStartId}, got ${firstInQ?.id}`);
  }
}

// 5. Verify all 14 Sajdah markers match both warsh.SajdaList and inline ۩ glyph
const sajdaExpected = new Set(warsh.SajdaList);
const sajdaActual = ayahs.filter((a) => a.sj === 1);
if (sajdaActual.length !== sajdaExpected.size) {
  errors.push(`Expected ${sajdaExpected.size} Sajdahs, found ${sajdaActual.length}`);
}
for (const a of sajdaActual) {
  if (!sajdaExpected.has(a.id)) errors.push(`Unexpected Sajdah flag at ${a.s}:${a.a}`);
  if (!a.txt.includes('۩')) errors.push(`Missing ۩ glyph in Sajdah verse ${a.s}:${a.a}`);
}

if (errors.length > 0) {
  console.error(`QURAN INTEGRITY AUDIT FAILED (${errors.length} error(s)):`);
  errors.slice(0, 30).forEach((e) => console.error('  -', e));
  process.exit(1);
}

console.log(
  `QURAN INTEGRITY AUDIT PASSED: 0 errors across ${ayahs.length} Warsh ayahs, 114 Surahs, 60 Hizbs, 240 Quarters, 480 Thumns, and ${sajdaActual.length} Sajdahs.`
);
