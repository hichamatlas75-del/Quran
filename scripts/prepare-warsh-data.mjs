import fs from 'node:fs';
import path from 'node:path';
import * as warsh from 'quran-meta/warsh';
import * as qalun from 'quran-meta/qalun';
import { convertAyah } from 'quran-meta';

const ROOT = process.cwd();
const RAW_V21_PATH = path.join(ROOT, 'public/data/warshData_v2-1.json');
const RAW_V10_PATH = path.join(ROOT, 'public/data/warshData_v10.json');
const RAW_PATH = fs.existsSync(RAW_V21_PATH) ? RAW_V21_PATH : RAW_V10_PATH;
const OUT_JSON = path.join(ROOT, 'public/data/warsh-mushaf.json');
const OUT_META_TS = path.join(ROOT, 'src/data/warshMeta.ts');

const raw = JSON.parse(fs.readFileSync(RAW_PATH, 'utf8'));
if (raw.length !== 6214) {
  throw new Error(`Expected 6214 Warsh ayahs, got ${raw.length}`);
}

const sajdaSet = new Set(warsh.SajdaList);

// Strip Arabic tashkeel/diacritics for fast client-side search indexing
function stripDiacritics(str) {
  return str
    .replace(/۞/g, '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u200F\u200E]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[٠-٩0-9]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Compute exact 480 Thumn starts (1-indexed ayah IDs) across all 60 Hizbs
const thumnStarts = []; // length 480, each = { thumnId, hizbId, rubInHizb, thumnInHizb, startAyahId, endAyahId }

for (let h = 1; h <= 60; h++) {
  const qStart = (h - 1) * 4 + 1;
  for (let qi = 0; qi < 4; qi++) {
    const qId = qStart + qi;
    const qStartId = warsh.HizbQuarterList[qId];
    const qEndId = warsh.HizbQuarterList[qId + 1] - 1;

    // Find mid-quarter thumn start: first check authentic KFGQPC ۞ marker inside (qStartId+1 .. qEndId)
    let secondThumnStartId = null;
    for (let id = qStartId + 1; id <= qEndId; id++) {
      if (raw[id - 1].aya_text.includes('۞')) {
        secondThumnStartId = id;
        break;
      }
    }

    // Fallback for Surah-boundary thumns via Qalun->Warsh exact mapping
    if (secondThumnStartId === null) {
      const qThumnId = (qId - 1) * 2 + 2;
      const qt = qalun.getThumunAlHizbMeta(qThumnId);
      const conv = convertAyah(qt.first[0], qt.first[1], 'Qalun', 'Warsh');
      const candidate = warsh.findAyahIdBySurah(conv[0], conv[1]);
      if (candidate > qStartId && candidate <= qEndId) {
        secondThumnStartId = candidate;
      } else {
        // Safe midpoint fallback if ever needed
        secondThumnStartId = Math.min(qEndId, Math.floor((qStartId + qEndId) / 2) + 1);
      }
    }

    const t1 = (h - 1) * 8 + qi * 2 + 1;
    const t2 = t1 + 1;

    thumnStarts.push({
      thumnId: t1,
      hizbId: h,
      rubId: qId,
      thumnInHizb: qi * 2 + 1,
      startAyahId: qStartId,
      endAyahId: secondThumnStartId - 1
    });
    thumnStarts.push({
      thumnId: t2,
      hizbId: h,
      rubId: qId,
      thumnInHizb: qi * 2 + 2,
      startAyahId: secondThumnStartId,
      endAyahId: qEndId
    });
  }
}

if (thumnStarts.length !== 480) {
  throw new Error(`Expected 480 thumns, got ${thumnStarts.length}`);
}

// Build ayah lookup for thumnId / rubId / hizbId
const ayahDivision = new Array(6215);
for (const t of thumnStarts) {
  for (let id = t.startAyahId; id <= t.endAyahId; id++) {
    ayahDivision[id] = t;
  }
}

// Verify every single ayah 1..6214 is assigned
for (let id = 1; id <= 6214; id++) {
  if (!ayahDivision[id]) {
    throw new Error(`Ayah ${id} missing division!`);
  }
}

// Build compact mushaf JSON array
const compactAyahs = raw.map((item) => {
  const div = ayahDivision[item.id];
  const hafsPair = warsh.convertAyahTo(item.sura_no, item.aya_no, 'Hafs');
  // Separate trailing Warsh ayah number (Eastern digits in v10 or PUA medallion ligature in v2.1)
  // and leading ۞ marker; replace U+00A0 (NBSP) with U+0020 so 100% of codepoints exist in warsh.10.woff2
  const rawTxt = item.aya_text.trim();
  const cleanTxt = rawTxt
    .replace(/\u00a0?[\uFB50-\uFDFF\uFE70-\uFEFF\uE000-\uF8FF٠-٩]+$/, '')
    .replace(/^۞\u00a0?\s*/, '')
    .replace(/\u00a0/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();
  const hasMidStar = cleanTxt.includes('۞');

  return {
    id: item.id,
    s: item.sura_no,
    a: item.aya_no,
    p: Number(item.page),
    j: item.jozz,
    h: div.hizbId,
    r: div.rubId,
    t: div.thumnId,
    ti: div.thumnInHizb,
    txt: cleanTxt,
    plain: stripDiacritics(cleanTxt),
    hs: hafsPair[0],
    ha: hafsPair[1],
    ...(sajdaSet.has(item.id) ? { sj: 1 } : {}),
    ...(hasMidStar ? { ms: 1 } : {})
  };
});

fs.writeFileSync(OUT_JSON, JSON.stringify(compactAyahs));

// Build Surah metadata (114 surahs)
const surahs = [];
for (let s = 1; s <= 114; s++) {
  const [startId, ayahCount, revelationOrder, rukuCount, nameAr, isMeccan] = warsh.SurahList[s];
  const firstAyah = compactAyahs[startId - 1];
  const lastAyah = compactAyahs[startId + ayahCount - 2];
  const rawItem = raw[startId - 1];
  surahs.push({
    number: s,
    nameAr: nameAr.trim(),
    nameEn: rawItem.sura_name_en.trim(),
    ayahCount,
    isMeccan: Boolean(isMeccan),
    startAyahId: startId,
    endAyahId: startId + ayahCount - 1,
    startHizb: firstAyah.h,
    endHizb: lastAyah.h,
    startPage: firstAyah.p,
    juz: firstAyah.j
  });
}

// Build 60 Hizb metadata with all 8 Thumns each
const hizbs = [];
for (let h = 1; h <= 60; h++) {
  const hThumns = thumnStarts.filter((t) => t.hizbId === h);
  const startId = hThumns[0].startAyahId;
  const endId = hThumns[hThumns.length - 1].endAyahId;
  const startAyah = compactAyahs[startId - 1];
  const endAyah = compactAyahs[endId - 1];

  // Collect distinct surah numbers covered in this hizb
  const surahNums = [];
  for (let id = startId; id <= endId; id++) {
    const sn = compactAyahs[id - 1].s;
    if (surahNums[surahNums.length - 1] !== sn) surahNums.push(sn);
  }

  const previewText = startAyah.txt.split(' ').slice(0, 6).join(' ');

  hizbs.push({
    number: h,
    juz: Math.ceil(h / 2),
    startAyahId: startId,
    endAyahId: endId,
    ayahCount: endId - startId + 1,
    startSurah: startAyah.s,
    startAyahNo: startAyah.a,
    endSurah: endAyah.s,
    endAyahNo: endAyah.a,
    startPage: startAyah.p,
    endPage: endAyah.p,
    surahs: surahNums,
    preview: previewText,
    thumns: hThumns.map((t) => {
      const a = compactAyahs[t.startAyahId - 1];
      return {
        thumnId: t.thumnId,
        thumnInHizb: t.thumnInHizb,
        startAyahId: t.startAyahId,
        endAyahId: t.endAyahId,
        surah: a.s,
        ayahNo: a.a,
        preview: a.txt.split(' ').slice(0, 4).join(' ')
      };
    })
  });
}

fs.mkdirSync(path.dirname(OUT_META_TS), { recursive: true });
const tsContent = `// Auto-generated from official King Fahd Complex (KFGQPC) Warsh v2.1 data & quran-meta/warsh
export interface ThumnMeta {
  thumnId: number;
  thumnInHizb: number; // 1..8
  startAyahId: number;
  endAyahId: number;
  surah: number;
  ayahNo: number;
  preview: string;
}

export interface HizbMeta {
  number: number; // 1..60
  juz: number; // 1..30
  startAyahId: number;
  endAyahId: number;
  ayahCount: number;
  startSurah: number;
  startAyahNo: number;
  endSurah: number;
  endAyahNo: number;
  startPage: number;
  endPage: number;
  surahs: number[];
  preview: string;
  thumns: ThumnMeta[];
}

export interface SurahMeta {
  number: number; // 1..114
  nameAr: string;
  nameEn: string;
  ayahCount: number;
  isMeccan: boolean;
  startAyahId: number;
  endAyahId: number;
  startHizb: number;
  endHizb: number;
  startPage: number;
  juz: number;
}

export const THUMN_LABELS: Record<number, { short: string; full: string; isQuarter: boolean }> = {
  1: { short: 'الحزب', full: 'بداية الحزب (الثمن 1)', isQuarter: true },
  2: { short: 'ثمن 2', full: 'الثمن الثاني', isQuarter: false },
  3: { short: 'الربع', full: 'ربع الحزب (الثمن 3)', isQuarter: true },
  4: { short: 'ثمن 4', full: 'الثمن الرابع', isQuarter: false },
  5: { short: 'النصف', full: 'نصف الحزب (الثمن 5)', isQuarter: true },
  6: { short: 'ثمن 6', full: 'الثمن السادس', isQuarter: false },
  7: { short: '3 أرباع', full: 'ثلاثة أرباع الحزب (الثمن 7)', isQuarter: true },
  8: { short: 'ثمن 8', full: 'الثمن الثامن', isQuarter: false }
};

export const WARSH_SURAHS: SurahMeta[] = ${JSON.stringify(surahs, null, 2)};

export const WARSH_HIZBS: HizbMeta[] = ${JSON.stringify(hizbs, null, 2)};
`;

fs.writeFileSync(OUT_META_TS, tsContent);

// Clean up raw uncompressed duplicate so we don't ship 2.7MB twice!
fs.unlinkSync(RAW_PATH);

const outSize = (fs.statSync(OUT_JSON).size / (1024 * 1024)).toFixed(2);
console.log(`Generated ${OUT_JSON} (${outSize} MB) with ${compactAyahs.length} Warsh ayahs`);
console.log(`Generated ${OUT_META_TS} with ${hizbs.length} Hizbs, ${thumnStarts.length} Thumns, ${surahs.length} Surahs`);
