// Auto-generated from official King Fahd Complex (KFGQPC) Warsh v2.1 data & quran-meta/warsh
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

export const WARSH_SURAHS: SurahMeta[] = [
  {
    "number": 1,
    "nameAr": "الفَاتِحة",
    "nameEn": "Al-Fātiḥah",
    "ayahCount": 7,
    "isMeccan": true,
    "startAyahId": 1,
    "endAyahId": 7,
    "startHizb": 1,
    "endHizb": 1,
    "startPage": 1,
    "juz": 1
  },
  {
    "number": 2,
    "nameAr": "البَقَرَة",
    "nameEn": "Al-Baqarah",
    "ayahCount": 285,
    "isMeccan": false,
    "startAyahId": 8,
    "endAyahId": 292,
    "startHizb": 1,
    "endHizb": 5,
    "startPage": 2,
    "juz": 1
  },
  {
    "number": 3,
    "nameAr": "آل عِمران",
    "nameEn": "Āl-‘Imrān",
    "ayahCount": 200,
    "isMeccan": false,
    "startAyahId": 293,
    "endAyahId": 492,
    "startHizb": 5,
    "endHizb": 8,
    "startPage": 50,
    "juz": 3
  },
  {
    "number": 4,
    "nameAr": "النِّسَاء",
    "nameEn": "An-Nisā’",
    "ayahCount": 175,
    "isMeccan": false,
    "startAyahId": 493,
    "endAyahId": 667,
    "startHizb": 8,
    "endHizb": 11,
    "startPage": 77,
    "juz": 4
  },
  {
    "number": 5,
    "nameAr": "المَائدة",
    "nameEn": "Al-Mā’idah",
    "ayahCount": 122,
    "isMeccan": false,
    "startAyahId": 668,
    "endAyahId": 789,
    "startHizb": 11,
    "endHizb": 13,
    "startPage": 106,
    "juz": 6
  },
  {
    "number": 6,
    "nameAr": "الأنعَام",
    "nameEn": "Al-An‘ām",
    "ayahCount": 167,
    "isMeccan": true,
    "startAyahId": 790,
    "endAyahId": 956,
    "startHizb": 13,
    "endHizb": 15,
    "startPage": 128,
    "juz": 7
  },
  {
    "number": 7,
    "nameAr": "الأعرَاف",
    "nameEn": "Al-A‘rāf",
    "ayahCount": 206,
    "isMeccan": true,
    "startAyahId": 957,
    "endAyahId": 1162,
    "startHizb": 15,
    "endHizb": 18,
    "startPage": 151,
    "juz": 8
  },
  {
    "number": 8,
    "nameAr": "الأنفَال",
    "nameEn": "Al-Anfāl",
    "ayahCount": 76,
    "isMeccan": false,
    "startAyahId": 1163,
    "endAyahId": 1238,
    "startHizb": 18,
    "endHizb": 19,
    "startPage": 177,
    "juz": 9
  },
  {
    "number": 9,
    "nameAr": "التوبَة",
    "nameEn": "At-Taubah",
    "ayahCount": 130,
    "isMeccan": false,
    "startAyahId": 1239,
    "endAyahId": 1368,
    "startHizb": 19,
    "endHizb": 21,
    "startPage": 187,
    "juz": 10
  },
  {
    "number": 10,
    "nameAr": "يُونس",
    "nameEn": "Yūnus",
    "ayahCount": 109,
    "isMeccan": true,
    "startAyahId": 1369,
    "endAyahId": 1477,
    "startHizb": 21,
    "endHizb": 22,
    "startPage": 208,
    "juz": 11
  },
  {
    "number": 11,
    "nameAr": "هُود",
    "nameEn": "Hūd",
    "ayahCount": 121,
    "isMeccan": true,
    "startAyahId": 1478,
    "endAyahId": 1598,
    "startHizb": 22,
    "endHizb": 24,
    "startPage": 221,
    "juz": 11
  },
  {
    "number": 12,
    "nameAr": "يُوسُف",
    "nameEn": "Yūsuf",
    "ayahCount": 111,
    "isMeccan": true,
    "startAyahId": 1599,
    "endAyahId": 1709,
    "startHizb": 24,
    "endHizb": 25,
    "startPage": 235,
    "juz": 12
  },
  {
    "number": 13,
    "nameAr": "الرَّعد",
    "nameEn": "Ar-Ra‘d",
    "ayahCount": 44,
    "isMeccan": false,
    "startAyahId": 1710,
    "endAyahId": 1753,
    "startHizb": 25,
    "endHizb": 26,
    "startPage": 249,
    "juz": 13
  },
  {
    "number": 14,
    "nameAr": "إبراهِيم",
    "nameEn": "Ibrāhīm",
    "ayahCount": 54,
    "isMeccan": true,
    "startAyahId": 1754,
    "endAyahId": 1807,
    "startHizb": 26,
    "endHizb": 26,
    "startPage": 255,
    "juz": 13
  },
  {
    "number": 15,
    "nameAr": "الحِجر",
    "nameEn": "Al-Ḥijr",
    "ayahCount": 99,
    "isMeccan": true,
    "startAyahId": 1808,
    "endAyahId": 1906,
    "startHizb": 27,
    "endHizb": 27,
    "startPage": 262,
    "juz": 14
  },
  {
    "number": 16,
    "nameAr": "النَّحل",
    "nameEn": "An-Naḥl",
    "ayahCount": 128,
    "isMeccan": true,
    "startAyahId": 1907,
    "endAyahId": 2034,
    "startHizb": 27,
    "endHizb": 28,
    "startPage": 267,
    "juz": 14
  },
  {
    "number": 17,
    "nameAr": "الإسرَاء",
    "nameEn": "Al-Isrā’",
    "ayahCount": 110,
    "isMeccan": true,
    "startAyahId": 2035,
    "endAyahId": 2144,
    "startHizb": 29,
    "endHizb": 30,
    "startPage": 282,
    "juz": 15
  },
  {
    "number": 18,
    "nameAr": "الكَهف",
    "nameEn": "Al-Kahf",
    "ayahCount": 105,
    "isMeccan": true,
    "startAyahId": 2145,
    "endAyahId": 2249,
    "startHizb": 30,
    "endHizb": 31,
    "startPage": 293,
    "juz": 15
  },
  {
    "number": 19,
    "nameAr": "مَريَم",
    "nameEn": "Maryam",
    "ayahCount": 99,
    "isMeccan": true,
    "startAyahId": 2250,
    "endAyahId": 2348,
    "startHizb": 31,
    "endHizb": 31,
    "startPage": 305,
    "juz": 16
  },
  {
    "number": 20,
    "nameAr": "طه",
    "nameEn": "Ṭā-Hā",
    "ayahCount": 134,
    "isMeccan": true,
    "startAyahId": 2349,
    "endAyahId": 2482,
    "startHizb": 32,
    "endHizb": 32,
    "startPage": 312,
    "juz": 16
  },
  {
    "number": 21,
    "nameAr": "الأنبيَاء",
    "nameEn": "Al-Anbiyā’",
    "ayahCount": 111,
    "isMeccan": true,
    "startAyahId": 2483,
    "endAyahId": 2593,
    "startHizb": 33,
    "endHizb": 33,
    "startPage": 322,
    "juz": 17
  },
  {
    "number": 22,
    "nameAr": "الحج",
    "nameEn": "Al-Ḥajj",
    "ayahCount": 76,
    "isMeccan": false,
    "startAyahId": 2594,
    "endAyahId": 2669,
    "startHizb": 34,
    "endHizb": 34,
    "startPage": 332,
    "juz": 17
  },
  {
    "number": 23,
    "nameAr": "المؤمنُون",
    "nameEn": "Al-Mu’minūn",
    "ayahCount": 119,
    "isMeccan": true,
    "startAyahId": 2670,
    "endAyahId": 2788,
    "startHizb": 35,
    "endHizb": 35,
    "startPage": 342,
    "juz": 18
  },
  {
    "number": 24,
    "nameAr": "النور",
    "nameEn": "An-Nūr",
    "ayahCount": 62,
    "isMeccan": false,
    "startAyahId": 2789,
    "endAyahId": 2850,
    "startHizb": 35,
    "endHizb": 36,
    "startPage": 350,
    "juz": 18
  },
  {
    "number": 25,
    "nameAr": "الفُرقَان",
    "nameEn": "Al-Furqān",
    "ayahCount": 77,
    "isMeccan": true,
    "startAyahId": 2851,
    "endAyahId": 2927,
    "startHizb": 36,
    "endHizb": 37,
    "startPage": 359,
    "juz": 18
  },
  {
    "number": 26,
    "nameAr": "الشعراء",
    "nameEn": "Ash-Shu‘arā’",
    "ayahCount": 226,
    "isMeccan": true,
    "startAyahId": 2928,
    "endAyahId": 3153,
    "startHizb": 37,
    "endHizb": 38,
    "startPage": 367,
    "juz": 19
  },
  {
    "number": 27,
    "nameAr": "النَّمل",
    "nameEn": "An-Naml",
    "ayahCount": 95,
    "isMeccan": true,
    "startAyahId": 3154,
    "endAyahId": 3248,
    "startHizb": 38,
    "endHizb": 39,
    "startPage": 377,
    "juz": 19
  },
  {
    "number": 28,
    "nameAr": "القَصَص",
    "nameEn": "Al-Qaṣaṣ",
    "ayahCount": 88,
    "isMeccan": true,
    "startAyahId": 3249,
    "endAyahId": 3336,
    "startHizb": 39,
    "endHizb": 40,
    "startPage": 385,
    "juz": 20
  },
  {
    "number": 29,
    "nameAr": "العَنكبُوت",
    "nameEn": "Al-‘Ankabūt",
    "ayahCount": 69,
    "isMeccan": true,
    "startAyahId": 3337,
    "endAyahId": 3405,
    "startHizb": 40,
    "endHizb": 41,
    "startPage": 396,
    "juz": 20
  },
  {
    "number": 30,
    "nameAr": "الرُّوم",
    "nameEn": "Ar-Rūm",
    "ayahCount": 59,
    "isMeccan": true,
    "startAyahId": 3406,
    "endAyahId": 3464,
    "startHizb": 41,
    "endHizb": 41,
    "startPage": 404,
    "juz": 21
  },
  {
    "number": 31,
    "nameAr": "لُقمَان",
    "nameEn": "Luqmān",
    "ayahCount": 33,
    "isMeccan": true,
    "startAyahId": 3465,
    "endAyahId": 3497,
    "startHizb": 41,
    "endHizb": 42,
    "startPage": 411,
    "juz": 21
  },
  {
    "number": 32,
    "nameAr": "السَّجدة",
    "nameEn": "As-Sajdah",
    "ayahCount": 30,
    "isMeccan": true,
    "startAyahId": 3498,
    "endAyahId": 3527,
    "startHizb": 42,
    "endHizb": 42,
    "startPage": 415,
    "juz": 21
  },
  {
    "number": 33,
    "nameAr": "الأحزَاب",
    "nameEn": "Al-Aḥzāb",
    "ayahCount": 73,
    "isMeccan": false,
    "startAyahId": 3528,
    "endAyahId": 3600,
    "startHizb": 42,
    "endHizb": 43,
    "startPage": 418,
    "juz": 21
  },
  {
    "number": 34,
    "nameAr": "سَبإ",
    "nameEn": "Saba’",
    "ayahCount": 54,
    "isMeccan": true,
    "startAyahId": 3601,
    "endAyahId": 3654,
    "startHizb": 43,
    "endHizb": 44,
    "startPage": 428,
    "juz": 22
  },
  {
    "number": 35,
    "nameAr": "فَاطِر",
    "nameEn": "Fāṭir",
    "ayahCount": 46,
    "isMeccan": true,
    "startAyahId": 3655,
    "endAyahId": 3700,
    "startHizb": 44,
    "endHizb": 44,
    "startPage": 434,
    "juz": 22
  },
  {
    "number": 36,
    "nameAr": "يسٓ",
    "nameEn": "Yā-Sīn",
    "ayahCount": 82,
    "isMeccan": true,
    "startAyahId": 3701,
    "endAyahId": 3782,
    "startHizb": 44,
    "endHizb": 45,
    "startPage": 440,
    "juz": 22
  },
  {
    "number": 37,
    "nameAr": "الصَّافَات",
    "nameEn": "Aṣ-Ṣāffāt",
    "ayahCount": 182,
    "isMeccan": true,
    "startAyahId": 3783,
    "endAyahId": 3964,
    "startHizb": 45,
    "endHizb": 46,
    "startPage": 446,
    "juz": 23
  },
  {
    "number": 38,
    "nameAr": "صٓ",
    "nameEn": "Ṣād",
    "ayahCount": 86,
    "isMeccan": true,
    "startAyahId": 3965,
    "endAyahId": 4050,
    "startHizb": 46,
    "endHizb": 46,
    "startPage": 453,
    "juz": 23
  },
  {
    "number": 39,
    "nameAr": "الزُّمَر",
    "nameEn": "Az-Zumar",
    "ayahCount": 72,
    "isMeccan": true,
    "startAyahId": 4051,
    "endAyahId": 4122,
    "startHizb": 46,
    "endHizb": 47,
    "startPage": 458,
    "juz": 23
  },
  {
    "number": 40,
    "nameAr": "غَافِر",
    "nameEn": "Ghāfir",
    "ayahCount": 84,
    "isMeccan": true,
    "startAyahId": 4123,
    "endAyahId": 4206,
    "startHizb": 47,
    "endHizb": 48,
    "startPage": 467,
    "juz": 24
  },
  {
    "number": 41,
    "nameAr": "فُصِّلَت",
    "nameEn": "Fuṣṣilat",
    "ayahCount": 53,
    "isMeccan": true,
    "startAyahId": 4207,
    "endAyahId": 4259,
    "startHizb": 48,
    "endHizb": 49,
    "startPage": 477,
    "juz": 24
  },
  {
    "number": 42,
    "nameAr": "الشُّورى",
    "nameEn": "Ash-Shūra",
    "ayahCount": 50,
    "isMeccan": true,
    "startAyahId": 4260,
    "endAyahId": 4309,
    "startHizb": 49,
    "endHizb": 49,
    "startPage": 483,
    "juz": 25
  },
  {
    "number": 43,
    "nameAr": "الزُّخرُف",
    "nameEn": "Az-Zukhruf",
    "ayahCount": 89,
    "isMeccan": true,
    "startAyahId": 4310,
    "endAyahId": 4398,
    "startHizb": 49,
    "endHizb": 50,
    "startPage": 489,
    "juz": 25
  },
  {
    "number": 44,
    "nameAr": "الدُّخان",
    "nameEn": "Ad-Dukhān",
    "ayahCount": 56,
    "isMeccan": true,
    "startAyahId": 4399,
    "endAyahId": 4454,
    "startHizb": 50,
    "endHizb": 50,
    "startPage": 496,
    "juz": 25
  },
  {
    "number": 45,
    "nameAr": "الجاثِية",
    "nameEn": "Al-Jāthiyah",
    "ayahCount": 36,
    "isMeccan": true,
    "startAyahId": 4455,
    "endAyahId": 4490,
    "startHizb": 50,
    "endHizb": 50,
    "startPage": 499,
    "juz": 25
  },
  {
    "number": 46,
    "nameAr": "الأحقَاف",
    "nameEn": "Al-Aḥqāf",
    "ayahCount": 34,
    "isMeccan": true,
    "startAyahId": 4491,
    "endAyahId": 4524,
    "startHizb": 51,
    "endHizb": 51,
    "startPage": 502,
    "juz": 26
  },
  {
    "number": 47,
    "nameAr": "مُحمد",
    "nameEn": "Muḥammad",
    "ayahCount": 39,
    "isMeccan": false,
    "startAyahId": 4525,
    "endAyahId": 4563,
    "startHizb": 51,
    "endHizb": 51,
    "startPage": 507,
    "juz": 26
  },
  {
    "number": 48,
    "nameAr": "الفَتح",
    "nameEn": "Al-Fatḥ",
    "ayahCount": 29,
    "isMeccan": false,
    "startAyahId": 4564,
    "endAyahId": 4592,
    "startHizb": 51,
    "endHizb": 52,
    "startPage": 511,
    "juz": 26
  },
  {
    "number": 49,
    "nameAr": "الحُجُرَات",
    "nameEn": "Al-Ḥujurāt",
    "ayahCount": 18,
    "isMeccan": false,
    "startAyahId": 4593,
    "endAyahId": 4610,
    "startHizb": 52,
    "endHizb": 52,
    "startPage": 515,
    "juz": 26
  },
  {
    "number": 50,
    "nameAr": "قٓ",
    "nameEn": "Qāf",
    "ayahCount": 45,
    "isMeccan": true,
    "startAyahId": 4611,
    "endAyahId": 4655,
    "startHizb": 52,
    "endHizb": 52,
    "startPage": 518,
    "juz": 26
  },
  {
    "number": 51,
    "nameAr": "الذَّاريَات",
    "nameEn": "Adh-Dhāriyāt",
    "ayahCount": 60,
    "isMeccan": true,
    "startAyahId": 4656,
    "endAyahId": 4715,
    "startHizb": 52,
    "endHizb": 53,
    "startPage": 520,
    "juz": 26
  },
  {
    "number": 52,
    "nameAr": "الطُّور",
    "nameEn": "Aṭ-Ṭūr",
    "ayahCount": 47,
    "isMeccan": true,
    "startAyahId": 4716,
    "endAyahId": 4762,
    "startHizb": 53,
    "endHizb": 53,
    "startPage": 523,
    "juz": 27
  },
  {
    "number": 53,
    "nameAr": "النَّجم",
    "nameEn": "An-Najm",
    "ayahCount": 61,
    "isMeccan": true,
    "startAyahId": 4763,
    "endAyahId": 4823,
    "startHizb": 53,
    "endHizb": 53,
    "startPage": 526,
    "juz": 27
  },
  {
    "number": 54,
    "nameAr": "القَمَر",
    "nameEn": "Al-Qamar",
    "ayahCount": 55,
    "isMeccan": true,
    "startAyahId": 4824,
    "endAyahId": 4878,
    "startHizb": 53,
    "endHizb": 53,
    "startPage": 528,
    "juz": 27
  },
  {
    "number": 55,
    "nameAr": "الرَّحمٰن",
    "nameEn": "Ar-Raḥmān",
    "ayahCount": 77,
    "isMeccan": false,
    "startAyahId": 4879,
    "endAyahId": 4955,
    "startHizb": 54,
    "endHizb": 54,
    "startPage": 531,
    "juz": 27
  },
  {
    "number": 56,
    "nameAr": "الوَاقِعة",
    "nameEn": "Al-Wāqi‘ah",
    "ayahCount": 99,
    "isMeccan": true,
    "startAyahId": 4956,
    "endAyahId": 5054,
    "startHizb": 54,
    "endHizb": 54,
    "startPage": 534,
    "juz": 27
  },
  {
    "number": 57,
    "nameAr": "الحدِيد",
    "nameEn": "Al-Ḥadīd",
    "ayahCount": 28,
    "isMeccan": false,
    "startAyahId": 5055,
    "endAyahId": 5082,
    "startHizb": 54,
    "endHizb": 54,
    "startPage": 537,
    "juz": 27
  },
  {
    "number": 58,
    "nameAr": "المُجَادلة",
    "nameEn": "Al-Mujādilah",
    "ayahCount": 21,
    "isMeccan": false,
    "startAyahId": 5083,
    "endAyahId": 5103,
    "startHizb": 55,
    "endHizb": 55,
    "startPage": 542,
    "juz": 28
  },
  {
    "number": 59,
    "nameAr": "الحَشر",
    "nameEn": "Al-Ḥashr",
    "ayahCount": 24,
    "isMeccan": false,
    "startAyahId": 5104,
    "endAyahId": 5127,
    "startHizb": 55,
    "endHizb": 55,
    "startPage": 545,
    "juz": 28
  },
  {
    "number": 60,
    "nameAr": "المُمتَحنَة",
    "nameEn": "Al-Mumtaḥanah",
    "ayahCount": 13,
    "isMeccan": false,
    "startAyahId": 5128,
    "endAyahId": 5140,
    "startHizb": 55,
    "endHizb": 55,
    "startPage": 549,
    "juz": 28
  },
  {
    "number": 61,
    "nameAr": "الصَّف",
    "nameEn": "Aṣ-Ṣaff",
    "ayahCount": 14,
    "isMeccan": false,
    "startAyahId": 5141,
    "endAyahId": 5154,
    "startHizb": 55,
    "endHizb": 55,
    "startPage": 551,
    "juz": 28
  },
  {
    "number": 62,
    "nameAr": "الجُمعَة",
    "nameEn": "Al-Jumu‘ah",
    "ayahCount": 11,
    "isMeccan": false,
    "startAyahId": 5155,
    "endAyahId": 5165,
    "startHizb": 56,
    "endHizb": 56,
    "startPage": 553,
    "juz": 28
  },
  {
    "number": 63,
    "nameAr": "المُنَافِقُونَ",
    "nameEn": "Al-Munāfiqūn",
    "ayahCount": 11,
    "isMeccan": false,
    "startAyahId": 5166,
    "endAyahId": 5176,
    "startHizb": 56,
    "endHizb": 56,
    "startPage": 554,
    "juz": 28
  },
  {
    "number": 64,
    "nameAr": "التغَابُن",
    "nameEn": "At-Taghābun",
    "ayahCount": 18,
    "isMeccan": false,
    "startAyahId": 5177,
    "endAyahId": 5194,
    "startHizb": 56,
    "endHizb": 56,
    "startPage": 556,
    "juz": 28
  },
  {
    "number": 65,
    "nameAr": "الطَّلَاق",
    "nameEn": "Aṭ-Ṭalāq",
    "ayahCount": 12,
    "isMeccan": false,
    "startAyahId": 5195,
    "endAyahId": 5206,
    "startHizb": 56,
    "endHizb": 56,
    "startPage": 558,
    "juz": 28
  },
  {
    "number": 66,
    "nameAr": "التَّحرِيم",
    "nameEn": "At-Taḥrīm",
    "ayahCount": 12,
    "isMeccan": false,
    "startAyahId": 5207,
    "endAyahId": 5218,
    "startHizb": 56,
    "endHizb": 56,
    "startPage": 560,
    "juz": 28
  },
  {
    "number": 67,
    "nameAr": "المُلك",
    "nameEn": "Al-Mulk",
    "ayahCount": 31,
    "isMeccan": true,
    "startAyahId": 5219,
    "endAyahId": 5249,
    "startHizb": 57,
    "endHizb": 57,
    "startPage": 562,
    "juz": 29
  },
  {
    "number": 68,
    "nameAr": "القَلَم",
    "nameEn": "Al-Qalam",
    "ayahCount": 52,
    "isMeccan": true,
    "startAyahId": 5250,
    "endAyahId": 5301,
    "startHizb": 57,
    "endHizb": 57,
    "startPage": 564,
    "juz": 29
  },
  {
    "number": 69,
    "nameAr": "الحَاقة",
    "nameEn": "Al-Ḥāqqah",
    "ayahCount": 52,
    "isMeccan": true,
    "startAyahId": 5302,
    "endAyahId": 5353,
    "startHizb": 57,
    "endHizb": 57,
    "startPage": 566,
    "juz": 29
  },
  {
    "number": 70,
    "nameAr": "المَعَارج",
    "nameEn": "Al-Ma‘ārij",
    "ayahCount": 44,
    "isMeccan": true,
    "startAyahId": 5354,
    "endAyahId": 5397,
    "startHizb": 57,
    "endHizb": 57,
    "startPage": 568,
    "juz": 29
  },
  {
    "number": 71,
    "nameAr": "نُوح",
    "nameEn": "Nūḥ",
    "ayahCount": 30,
    "isMeccan": true,
    "startAyahId": 5398,
    "endAyahId": 5427,
    "startHizb": 57,
    "endHizb": 57,
    "startPage": 570,
    "juz": 29
  },
  {
    "number": 72,
    "nameAr": "الجِن",
    "nameEn": "Al-Jinn",
    "ayahCount": 28,
    "isMeccan": true,
    "startAyahId": 5428,
    "endAyahId": 5455,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 572,
    "juz": 29
  },
  {
    "number": 73,
    "nameAr": "المُزمل",
    "nameEn": "Al-Muzzammil",
    "ayahCount": 18,
    "isMeccan": true,
    "startAyahId": 5456,
    "endAyahId": 5473,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 574,
    "juz": 29
  },
  {
    "number": 74,
    "nameAr": "المُدثر",
    "nameEn": "Al-Muddaththir",
    "ayahCount": 55,
    "isMeccan": true,
    "startAyahId": 5474,
    "endAyahId": 5528,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 575,
    "juz": 29
  },
  {
    "number": 75,
    "nameAr": "القِيَامة",
    "nameEn": "Al-Qiyāmah",
    "ayahCount": 39,
    "isMeccan": true,
    "startAyahId": 5529,
    "endAyahId": 5567,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 577,
    "juz": 29
  },
  {
    "number": 76,
    "nameAr": "الإنسَان",
    "nameEn": "Al-Insān",
    "ayahCount": 31,
    "isMeccan": false,
    "startAyahId": 5568,
    "endAyahId": 5598,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 578,
    "juz": 29
  },
  {
    "number": 77,
    "nameAr": "المُرسَلات",
    "nameEn": "Al-Mursalāt",
    "ayahCount": 50,
    "isMeccan": true,
    "startAyahId": 5599,
    "endAyahId": 5648,
    "startHizb": 58,
    "endHizb": 58,
    "startPage": 580,
    "juz": 29
  },
  {
    "number": 78,
    "nameAr": "النَّبَإ",
    "nameEn": "An-Naba’",
    "ayahCount": 40,
    "isMeccan": true,
    "startAyahId": 5649,
    "endAyahId": 5688,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 582,
    "juz": 30
  },
  {
    "number": 79,
    "nameAr": "النَّازعَات",
    "nameEn": "An-Nāzi‘āt",
    "ayahCount": 45,
    "isMeccan": true,
    "startAyahId": 5689,
    "endAyahId": 5733,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 583,
    "juz": 30
  },
  {
    "number": 80,
    "nameAr": "عَبَسَ",
    "nameEn": "‘Abasa",
    "ayahCount": 42,
    "isMeccan": true,
    "startAyahId": 5734,
    "endAyahId": 5775,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 585,
    "juz": 30
  },
  {
    "number": 81,
    "nameAr": "التَّكوير",
    "nameEn": "At-Takwīr",
    "ayahCount": 29,
    "isMeccan": true,
    "startAyahId": 5776,
    "endAyahId": 5804,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 586,
    "juz": 30
  },
  {
    "number": 82,
    "nameAr": "الانفِطَار",
    "nameEn": "Al-Infiṭār",
    "ayahCount": 19,
    "isMeccan": true,
    "startAyahId": 5805,
    "endAyahId": 5823,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 587,
    "juz": 30
  },
  {
    "number": 83,
    "nameAr": "المُطَففين",
    "nameEn": "Al-Muṭaffifīn",
    "ayahCount": 36,
    "isMeccan": true,
    "startAyahId": 5824,
    "endAyahId": 5859,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 587,
    "juz": 30
  },
  {
    "number": 84,
    "nameAr": "الانشِقَاق",
    "nameEn": "Al-Inshiqāq",
    "ayahCount": 25,
    "isMeccan": true,
    "startAyahId": 5860,
    "endAyahId": 5884,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 589,
    "juz": 30
  },
  {
    "number": 85,
    "nameAr": "البُرُوج",
    "nameEn": "Al-Burūj",
    "ayahCount": 22,
    "isMeccan": true,
    "startAyahId": 5885,
    "endAyahId": 5906,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 590,
    "juz": 30
  },
  {
    "number": 86,
    "nameAr": "الطَّارق",
    "nameEn": "Aṭ-Ṭāriq",
    "ayahCount": 17,
    "isMeccan": true,
    "startAyahId": 5907,
    "endAyahId": 5923,
    "startHizb": 59,
    "endHizb": 59,
    "startPage": 591,
    "juz": 30
  },
  {
    "number": 87,
    "nameAr": "الأعلى",
    "nameEn": "Al-A‘lā",
    "ayahCount": 19,
    "isMeccan": true,
    "startAyahId": 5924,
    "endAyahId": 5942,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 591,
    "juz": 30
  },
  {
    "number": 88,
    "nameAr": "الغَاشِية",
    "nameEn": "Al-Ghāshiyah",
    "ayahCount": 26,
    "isMeccan": true,
    "startAyahId": 5943,
    "endAyahId": 5968,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 592,
    "juz": 30
  },
  {
    "number": 89,
    "nameAr": "الفَجر",
    "nameEn": "Al-Fajr",
    "ayahCount": 32,
    "isMeccan": true,
    "startAyahId": 5969,
    "endAyahId": 6000,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 593,
    "juz": 30
  },
  {
    "number": 90,
    "nameAr": "البَلَد",
    "nameEn": "Al-Balad",
    "ayahCount": 20,
    "isMeccan": true,
    "startAyahId": 6001,
    "endAyahId": 6020,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 594,
    "juz": 30
  },
  {
    "number": 91,
    "nameAr": "الشَّمس",
    "nameEn": "Ash-Shams",
    "ayahCount": 15,
    "isMeccan": true,
    "startAyahId": 6021,
    "endAyahId": 6035,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 595,
    "juz": 30
  },
  {
    "number": 92,
    "nameAr": "اللَّيل",
    "nameEn": "Al-Lail",
    "ayahCount": 21,
    "isMeccan": true,
    "startAyahId": 6036,
    "endAyahId": 6056,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 595,
    "juz": 30
  },
  {
    "number": 93,
    "nameAr": "الضُّحى",
    "nameEn": "Aḍ-Ḍuḥā",
    "ayahCount": 11,
    "isMeccan": true,
    "startAyahId": 6057,
    "endAyahId": 6067,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 596,
    "juz": 30
  },
  {
    "number": 94,
    "nameAr": "الشَّرح",
    "nameEn": "Ash-Sharḥ",
    "ayahCount": 8,
    "isMeccan": true,
    "startAyahId": 6068,
    "endAyahId": 6075,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 596,
    "juz": 30
  },
  {
    "number": 95,
    "nameAr": "التِّين",
    "nameEn": "At-Tīn",
    "ayahCount": 8,
    "isMeccan": true,
    "startAyahId": 6076,
    "endAyahId": 6083,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 597,
    "juz": 30
  },
  {
    "number": 96,
    "nameAr": "العَلَق",
    "nameEn": "Al-‘Alaq",
    "ayahCount": 20,
    "isMeccan": true,
    "startAyahId": 6084,
    "endAyahId": 6103,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 597,
    "juz": 30
  },
  {
    "number": 97,
    "nameAr": "القَدر",
    "nameEn": "Al-Qadr",
    "ayahCount": 5,
    "isMeccan": true,
    "startAyahId": 6104,
    "endAyahId": 6108,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 598,
    "juz": 30
  },
  {
    "number": 98,
    "nameAr": "البَينَة",
    "nameEn": "Al-Bayyinah",
    "ayahCount": 8,
    "isMeccan": false,
    "startAyahId": 6109,
    "endAyahId": 6116,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 598,
    "juz": 30
  },
  {
    "number": 99,
    "nameAr": "الزَّلزَلة",
    "nameEn": "Az-Zalzalah",
    "ayahCount": 9,
    "isMeccan": false,
    "startAyahId": 6117,
    "endAyahId": 6125,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 599,
    "juz": 30
  },
  {
    "number": 100,
    "nameAr": "العَاديَات",
    "nameEn": "Al-‘Ādiyāt",
    "ayahCount": 11,
    "isMeccan": true,
    "startAyahId": 6126,
    "endAyahId": 6136,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 599,
    "juz": 30
  },
  {
    "number": 101,
    "nameAr": "القَارعَة",
    "nameEn": "Al-Qāri‘ah",
    "ayahCount": 10,
    "isMeccan": true,
    "startAyahId": 6137,
    "endAyahId": 6146,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 600,
    "juz": 30
  },
  {
    "number": 102,
    "nameAr": "التَّكاثُر",
    "nameEn": "At-Takāthur",
    "ayahCount": 8,
    "isMeccan": true,
    "startAyahId": 6147,
    "endAyahId": 6154,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 600,
    "juz": 30
  },
  {
    "number": 103,
    "nameAr": "العَصر",
    "nameEn": "Al-‘Aṣr",
    "ayahCount": 3,
    "isMeccan": true,
    "startAyahId": 6155,
    "endAyahId": 6157,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 601,
    "juz": 30
  },
  {
    "number": 104,
    "nameAr": "الهُمَزة",
    "nameEn": "Al-Humazah",
    "ayahCount": 9,
    "isMeccan": true,
    "startAyahId": 6158,
    "endAyahId": 6166,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 601,
    "juz": 30
  },
  {
    "number": 105,
    "nameAr": "الفِيل",
    "nameEn": "Al-Fīl",
    "ayahCount": 5,
    "isMeccan": true,
    "startAyahId": 6167,
    "endAyahId": 6171,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 601,
    "juz": 30
  },
  {
    "number": 106,
    "nameAr": "قُرَيش",
    "nameEn": "Quraish",
    "ayahCount": 5,
    "isMeccan": true,
    "startAyahId": 6172,
    "endAyahId": 6176,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 602,
    "juz": 30
  },
  {
    "number": 107,
    "nameAr": "المَاعُون",
    "nameEn": "Al-Mā‘ūn",
    "ayahCount": 6,
    "isMeccan": true,
    "startAyahId": 6177,
    "endAyahId": 6182,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 602,
    "juz": 30
  },
  {
    "number": 108,
    "nameAr": "الكَوثر",
    "nameEn": "Al-Kauthar",
    "ayahCount": 3,
    "isMeccan": true,
    "startAyahId": 6183,
    "endAyahId": 6185,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 602,
    "juz": 30
  },
  {
    "number": 109,
    "nameAr": "الكافِرون",
    "nameEn": "Al-Kāfirūn",
    "ayahCount": 6,
    "isMeccan": true,
    "startAyahId": 6186,
    "endAyahId": 6191,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 603,
    "juz": 30
  },
  {
    "number": 110,
    "nameAr": "النَّصر",
    "nameEn": "An-Naṣr",
    "ayahCount": 3,
    "isMeccan": false,
    "startAyahId": 6192,
    "endAyahId": 6194,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 603,
    "juz": 30
  },
  {
    "number": 111,
    "nameAr": "المَسَد",
    "nameEn": "Al-Masad",
    "ayahCount": 5,
    "isMeccan": true,
    "startAyahId": 6195,
    "endAyahId": 6199,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 603,
    "juz": 30
  },
  {
    "number": 112,
    "nameAr": "الإخلَاص",
    "nameEn": "Al-Ikhlāṣ",
    "ayahCount": 4,
    "isMeccan": true,
    "startAyahId": 6200,
    "endAyahId": 6203,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 604,
    "juz": 30
  },
  {
    "number": 113,
    "nameAr": "الفَلَق",
    "nameEn": "Al-Falaq",
    "ayahCount": 5,
    "isMeccan": true,
    "startAyahId": 6204,
    "endAyahId": 6208,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 604,
    "juz": 30
  },
  {
    "number": 114,
    "nameAr": "النَّاس",
    "nameEn": "An-Nās",
    "ayahCount": 6,
    "isMeccan": true,
    "startAyahId": 6209,
    "endAyahId": 6214,
    "startHizb": 60,
    "endHizb": 60,
    "startPage": 604,
    "juz": 30
  }
];

export const WARSH_HIZBS: HizbMeta[] = [
  {
    "number": 1,
    "juz": 1,
    "startAyahId": 1,
    "endAyahId": 81,
    "ayahCount": 81,
    "startSurah": 1,
    "startAyahNo": 1,
    "endSurah": 2,
    "endAyahNo": 74,
    "startPage": 1,
    "endPage": 11,
    "surahs": [
      1,
      2
    ],
    "preview": "اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ",
    "thumns": [
      {
        "thumnId": 1,
        "thumnInHizb": 1,
        "startAyahId": 1,
        "endAyahId": 22,
        "surah": 1,
        "ayahNo": 1,
        "preview": "اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ"
      },
      {
        "thumnId": 2,
        "thumnInHizb": 2,
        "startAyahId": 23,
        "endAyahId": 31,
        "surah": 2,
        "ayahNo": 16,
        "preview": "مَثَلُهُمْ كَمَثَلِ اِ۬لذِے اِ۪سْتَوْقَدَ"
      },
      {
        "thumnId": 3,
        "thumnInHizb": 3,
        "startAyahId": 32,
        "endAyahId": 39,
        "surah": 2,
        "ayahNo": 25,
        "preview": "إِنَّ اَ۬للَّهَ لَا يَسْتَحْيِۦٓ"
      },
      {
        "thumnId": 4,
        "thumnInHizb": 4,
        "startAyahId": 40,
        "endAyahId": 47,
        "surah": 2,
        "ayahNo": 33,
        "preview": "وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ اِ۟سْجُدُواْ"
      },
      {
        "thumnId": 5,
        "thumnInHizb": 5,
        "startAyahId": 48,
        "endAyahId": 59,
        "surah": 2,
        "ayahNo": 41,
        "preview": "وَلَا تَلْبِسُواْ اُ۬لْحَقَّ بِالْبَٰطِلِ"
      },
      {
        "thumnId": 6,
        "thumnInHizb": 6,
        "startAyahId": 60,
        "endAyahId": 65,
        "surah": 2,
        "ayahNo": 53,
        "preview": "وَإِذْ قَالَ مُوس۪ىٰ لِقَوْمِهِۦ"
      },
      {
        "thumnId": 7,
        "thumnInHizb": 7,
        "startAyahId": 66,
        "endAyahId": 72,
        "surah": 2,
        "ayahNo": 59,
        "preview": "وَإِذِ اِ۪سْتَسْق۪ىٰ مُوس۪ىٰ لِقَوْمِهِۦ"
      },
      {
        "thumnId": 8,
        "thumnInHizb": 8,
        "startAyahId": 73,
        "endAyahId": 81,
        "surah": 2,
        "ayahNo": 66,
        "preview": "وَإِذْ قَالَ مُوس۪ىٰ لِقَوْمِهِۦٓ"
      }
    ]
  },
  {
    "number": 2,
    "juz": 1,
    "startAyahId": 82,
    "endAyahId": 147,
    "ayahCount": 66,
    "startSurah": 2,
    "startAyahNo": 75,
    "endSurah": 2,
    "endAyahNo": 140,
    "startPage": 11,
    "endPage": 21,
    "surahs": [
      2
    ],
    "preview": "وَإِذَا لَقُواْ اُ۬لذِينَ ءَامَنُواْ قَالُوٓاْ ءَامَنَّاۖ",
    "thumns": [
      {
        "thumnId": 9,
        "thumnInHizb": 1,
        "startAyahId": 82,
        "endAyahId": 90,
        "surah": 2,
        "ayahNo": 75,
        "preview": "وَإِذَا لَقُواْ اُ۬لذِينَ ءَامَنُواْ"
      },
      {
        "thumnId": 10,
        "thumnInHizb": 2,
        "startAyahId": 91,
        "endAyahId": 97,
        "surah": 2,
        "ayahNo": 84,
        "preview": "ثُمَّ أَنتُمْ هَٰٓؤُلَآءِ تَقْتُلُونَ"
      },
      {
        "thumnId": 11,
        "thumnInHizb": 3,
        "startAyahId": 98,
        "endAyahId": 106,
        "surah": 2,
        "ayahNo": 91,
        "preview": "وَلَقَدْ جَآءَكُم مُّوس۪ىٰ بِالْبَيِّنَٰتِ"
      },
      {
        "thumnId": 12,
        "thumnInHizb": 4,
        "startAyahId": 107,
        "endAyahId": 111,
        "surah": 2,
        "ayahNo": 100,
        "preview": "وَلَمَّا جَآءَهُمْ رَسُولٞ مِّنْ"
      },
      {
        "thumnId": 13,
        "thumnInHizb": 5,
        "startAyahId": 112,
        "endAyahId": 119,
        "surah": 2,
        "ayahNo": 105,
        "preview": "مَا نَنسَخْ مِنَ اٰيَةٍ"
      },
      {
        "thumnId": 14,
        "thumnInHizb": 6,
        "startAyahId": 120,
        "endAyahId": 129,
        "surah": 2,
        "ayahNo": 113,
        "preview": "وَمَنَ اَظْلَمُ مِمَّن مَّنَعَ"
      },
      {
        "thumnId": 15,
        "thumnInHizb": 7,
        "startAyahId": 130,
        "endAyahId": 138,
        "surah": 2,
        "ayahNo": 123,
        "preview": "وَإِذِ اِ۪بْتَل۪ىٰٓ إِبْرَٰهِـيمَ رَبُّهُۥ"
      },
      {
        "thumnId": 16,
        "thumnInHizb": 8,
        "startAyahId": 139,
        "endAyahId": 147,
        "surah": 2,
        "ayahNo": 132,
        "preview": "أَمْ كُنتُمْ شُهَدَآءَ ا۪ذْ"
      }
    ]
  },
  {
    "number": 3,
    "juz": 2,
    "startAyahId": 148,
    "endAyahId": 207,
    "ayahCount": 60,
    "startSurah": 2,
    "startAyahNo": 141,
    "endSurah": 2,
    "endAyahNo": 200,
    "startPage": 22,
    "endPage": 31,
    "surahs": [
      2
    ],
    "preview": "سَيَقُولُ اُ۬لسُّفَهَآءُ مِنَ اَ۬لنَّاسِ مَا وَلّ۪يٰهُمْ",
    "thumns": [
      {
        "thumnId": 17,
        "thumnInHizb": 1,
        "startAyahId": 148,
        "endAyahId": 153,
        "surah": 2,
        "ayahNo": 141,
        "preview": "سَيَقُولُ اُ۬لسُّفَهَآءُ مِنَ اَ۬لنَّاسِ"
      },
      {
        "thumnId": 18,
        "thumnInHizb": 2,
        "startAyahId": 154,
        "endAyahId": 163,
        "surah": 2,
        "ayahNo": 147,
        "preview": "وَلِكُلّٖ وِجْهَةٌ هُوَ مُوَلِّيهَا"
      },
      {
        "thumnId": 19,
        "thumnInHizb": 3,
        "startAyahId": 164,
        "endAyahId": 171,
        "surah": 2,
        "ayahNo": 157,
        "preview": "إِنَّ اَ۬لصَّفَا وَالْمَرْوَةَ مِن"
      },
      {
        "thumnId": 20,
        "thumnInHizb": 4,
        "startAyahId": 172,
        "endAyahId": 182,
        "surah": 2,
        "ayahNo": 165,
        "preview": "إِذْ تَبَرَّأَ اَ۬لذِينَ اَ۟تُّبِعُواْ"
      },
      {
        "thumnId": 21,
        "thumnInHizb": 5,
        "startAyahId": 183,
        "endAyahId": 190,
        "surah": 2,
        "ayahNo": 176,
        "preview": "لَّيْسَ اَ۬لْبِرُّ أَن تُوَلُّواْ"
      },
      {
        "thumnId": 22,
        "thumnInHizb": 6,
        "startAyahId": 191,
        "endAyahId": 194,
        "surah": 2,
        "ayahNo": 184,
        "preview": "شَهْرُ رَمَضَانَ اَ۬لذِےٓ أُنزِلَ"
      },
      {
        "thumnId": 23,
        "thumnInHizb": 7,
        "startAyahId": 195,
        "endAyahId": 201,
        "surah": 2,
        "ayahNo": 188,
        "preview": "يَسْـَٔلُونَكَ عَنِ اِ۬لَاهِلَّةِۖ قُلْ"
      },
      {
        "thumnId": 24,
        "thumnInHizb": 8,
        "startAyahId": 202,
        "endAyahId": 207,
        "surah": 2,
        "ayahNo": 195,
        "preview": "وَأَتِمُّواْ اُ۬لْحَجَّ وَالْعُمْرَةَ لِلهِۖ"
      }
    ]
  },
  {
    "number": 4,
    "juz": 2,
    "startAyahId": 208,
    "endAyahId": 257,
    "ayahCount": 50,
    "startSurah": 2,
    "startAyahNo": 201,
    "endSurah": 2,
    "endAyahNo": 250,
    "startPage": 32,
    "endPage": 41,
    "surahs": [
      2
    ],
    "preview": "وَاذْكُرُواْ اُ۬للَّهَ فِےٓ أَيَّامٖ مَّعْدُودَٰتٖۖ فَمَن",
    "thumns": [
      {
        "thumnId": 25,
        "thumnInHizb": 1,
        "startAyahId": 208,
        "endAyahId": 217,
        "surah": 2,
        "ayahNo": 201,
        "preview": "وَاذْكُرُواْ اُ۬للَّهَ فِےٓ أَيَّامٖ"
      },
      {
        "thumnId": 26,
        "thumnInHizb": 2,
        "startAyahId": 218,
        "endAyahId": 223,
        "surah": 2,
        "ayahNo": 211,
        "preview": "كَانَ اَ۬لنَّاسُ أُمَّةٗ وَٰحِدَةٗ"
      },
      {
        "thumnId": 27,
        "thumnInHizb": 3,
        "startAyahId": 224,
        "endAyahId": 232,
        "surah": 2,
        "ayahNo": 217,
        "preview": "يَسْـَٔلُونَكَ عَنِ اِ۬لْخَمْرِ وَالْمَيْسِرِۖ"
      },
      {
        "thumnId": 28,
        "thumnInHizb": 4,
        "startAyahId": 233,
        "endAyahId": 237,
        "surah": 2,
        "ayahNo": 226,
        "preview": "وَالْمُطَلَّقَٰتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَٰثَةَ"
      },
      {
        "thumnId": 29,
        "thumnInHizb": 5,
        "startAyahId": 238,
        "endAyahId": 239,
        "surah": 2,
        "ayahNo": 231,
        "preview": "وَالْوَٰلِدَٰتُ يُرْضِعْنَ أَوْلَٰدَهُنَّ حَوْلَيْنِ"
      },
      {
        "thumnId": 30,
        "thumnInHizb": 6,
        "startAyahId": 240,
        "endAyahId": 247,
        "surah": 2,
        "ayahNo": 233,
        "preview": "وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا"
      },
      {
        "thumnId": 31,
        "thumnInHizb": 7,
        "startAyahId": 248,
        "endAyahId": 252,
        "surah": 2,
        "ayahNo": 241,
        "preview": "أَلَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 32,
        "thumnInHizb": 8,
        "startAyahId": 253,
        "endAyahId": 257,
        "surah": 2,
        "ayahNo": 246,
        "preview": "وَقَالَ لَهُمْ نَبِيٓـُٔهُمُۥٓ إِنَّ"
      }
    ]
  },
  {
    "number": 5,
    "juz": 3,
    "startAyahId": 258,
    "endAyahId": 306,
    "ayahCount": 49,
    "startSurah": 2,
    "startAyahNo": 251,
    "endSurah": 3,
    "endAyahNo": 14,
    "startPage": 42,
    "endPage": 51,
    "surahs": [
      2,
      3
    ],
    "preview": "تِلْكَ اَ۬لرُّسُلُۖ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٖۖ",
    "thumns": [
      {
        "thumnId": 33,
        "thumnInHizb": 1,
        "startAyahId": 258,
        "endAyahId": 263,
        "surah": 2,
        "ayahNo": 251,
        "preview": "تِلْكَ اَ۬لرُّسُلُۖ فَضَّلْنَا بَعْضَهُمْ"
      },
      {
        "thumnId": 34,
        "thumnInHizb": 2,
        "startAyahId": 264,
        "endAyahId": 268,
        "surah": 2,
        "ayahNo": 257,
        "preview": "أَلَمْ تَرَ إِلَى اَ۬لذِے"
      },
      {
        "thumnId": 35,
        "thumnInHizb": 3,
        "startAyahId": 269,
        "endAyahId": 272,
        "surah": 2,
        "ayahNo": 262,
        "preview": "قَوْلٞ مَّعْرُوفٞ وَمَغْفِرَةٌ خَيْرٞ"
      },
      {
        "thumnId": 36,
        "thumnInHizb": 4,
        "startAyahId": 273,
        "endAyahId": 277,
        "surah": 2,
        "ayahNo": 266,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ أَنفِقُواْ"
      },
      {
        "thumnId": 37,
        "thumnInHizb": 5,
        "startAyahId": 278,
        "endAyahId": 285,
        "surah": 2,
        "ayahNo": 271,
        "preview": "لَّيْسَ عَلَيْكَ هُد۪يٰهُمْۖ وَلَٰكِنَّ"
      },
      {
        "thumnId": 38,
        "thumnInHizb": 6,
        "startAyahId": 286,
        "endAyahId": 288,
        "surah": 2,
        "ayahNo": 279,
        "preview": "وَإِن كَانَ ذُو عُسْرَةٖ"
      },
      {
        "thumnId": 39,
        "thumnInHizb": 7,
        "startAyahId": 289,
        "endAyahId": 296,
        "surah": 2,
        "ayahNo": 282,
        "preview": "وَإِن كُنتُمْ عَلَىٰ سَفَرٖ"
      },
      {
        "thumnId": 40,
        "thumnInHizb": 8,
        "startAyahId": 297,
        "endAyahId": 306,
        "surah": 3,
        "ayahNo": 5,
        "preview": "اِنَّ اَ۬للَّهَ لَا يَخْف۪ىٰ"
      }
    ]
  },
  {
    "number": 6,
    "juz": 3,
    "startAyahId": 307,
    "endAyahId": 382,
    "ayahCount": 76,
    "startSurah": 3,
    "startAyahNo": 15,
    "endSurah": 3,
    "endAyahNo": 90,
    "startPage": 51,
    "endPage": 61,
    "surahs": [
      3
    ],
    "preview": "قُلَ اَوْ۟نَبِّئُكُم بِخَيْرٖ مِّن ذَٰلِكُمْۖ لِلذِينَ",
    "thumns": [
      {
        "thumnId": 41,
        "thumnInHizb": 1,
        "startAyahId": 307,
        "endAyahId": 314,
        "surah": 3,
        "ayahNo": 15,
        "preview": "قُلَ اَوْ۟نَبِّئُكُم بِخَيْرٖ مِّن"
      },
      {
        "thumnId": 42,
        "thumnInHizb": 2,
        "startAyahId": 315,
        "endAyahId": 324,
        "surah": 3,
        "ayahNo": 23,
        "preview": "أَلَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 43,
        "thumnInHizb": 3,
        "startAyahId": 325,
        "endAyahId": 333,
        "surah": 3,
        "ayahNo": 33,
        "preview": "إِنَّ اَ۬للَّهَ اَ۪صْطَف۪ىٰٓ ءَادَمَ"
      },
      {
        "thumnId": 44,
        "thumnInHizb": 4,
        "startAyahId": 334,
        "endAyahId": 342,
        "surah": 3,
        "ayahNo": 42,
        "preview": "وَإِذْ قَالَتِ اِ۬لْمَلَٰٓئِكَةُ يَٰمَرْيَمُ"
      },
      {
        "thumnId": 45,
        "thumnInHizb": 5,
        "startAyahId": 343,
        "endAyahId": 354,
        "surah": 3,
        "ayahNo": 51,
        "preview": "فَلَمَّآ أَحَسَّ عِيس۪ىٰ مِنْهُمُ"
      },
      {
        "thumnId": 46,
        "thumnInHizb": 6,
        "startAyahId": 355,
        "endAyahId": 365,
        "surah": 3,
        "ayahNo": 63,
        "preview": "قُلْ يَٰٓأَهْلَ اَ۬لْكِتَٰبِ تَعَالَوِاْ"
      },
      {
        "thumnId": 47,
        "thumnInHizb": 7,
        "startAyahId": 366,
        "endAyahId": 371,
        "surah": 3,
        "ayahNo": 74,
        "preview": "وَمِنَ اَهْلِ اِ۬لْكِتَٰبِ مَنِ"
      },
      {
        "thumnId": 48,
        "thumnInHizb": 8,
        "startAyahId": 372,
        "endAyahId": 382,
        "surah": 3,
        "ayahNo": 80,
        "preview": "وَإِذَ اَخَذَ اَ۬للَّهُ مِيثَٰقَ"
      }
    ]
  },
  {
    "number": 7,
    "juz": 4,
    "startAyahId": 383,
    "endAyahId": 462,
    "ayahCount": 80,
    "startSurah": 3,
    "startAyahNo": 91,
    "endSurah": 3,
    "endAyahNo": 170,
    "startPage": 62,
    "endPage": 72,
    "surahs": [
      3
    ],
    "preview": "لَن تَنَالُواْ اُ۬لْبِرَّ حَتَّىٰ تُنفِقُواْ مِمَّا",
    "thumns": [
      {
        "thumnId": 49,
        "thumnInHizb": 1,
        "startAyahId": 383,
        "endAyahId": 394,
        "surah": 3,
        "ayahNo": 91,
        "preview": "لَن تَنَالُواْ اُ۬لْبِرَّ حَتَّىٰ"
      },
      {
        "thumnId": 50,
        "thumnInHizb": 2,
        "startAyahId": 395,
        "endAyahId": 404,
        "surah": 3,
        "ayahNo": 103,
        "preview": "وَاعْتَصِمُواْ بِحَبْلِ اِ۬للَّهِ جَمِيعاٗۖ"
      },
      {
        "thumnId": 51,
        "thumnInHizb": 3,
        "startAyahId": 405,
        "endAyahId": 412,
        "surah": 3,
        "ayahNo": 113,
        "preview": "لَيْسُواْ سَوَآءٗۖ مِّنَ اَهْلِ"
      },
      {
        "thumnId": 52,
        "thumnInHizb": 4,
        "startAyahId": 413,
        "endAyahId": 424,
        "surah": 3,
        "ayahNo": 121,
        "preview": "وَإِذْ غَدَوْتَ مِنَ اَهْلِكَ"
      },
      {
        "thumnId": 53,
        "thumnInHizb": 5,
        "startAyahId": 425,
        "endAyahId": 435,
        "surah": 3,
        "ayahNo": 133,
        "preview": "سَارِعُوٓاْ إِلَىٰ مَغْفِرَةٖ مِّن"
      },
      {
        "thumnId": 54,
        "thumnInHizb": 6,
        "startAyahId": 436,
        "endAyahId": 444,
        "surah": 3,
        "ayahNo": 144,
        "preview": "وَمَا مُحَمَّدٌ اِلَّا رَسُولٞ"
      },
      {
        "thumnId": 55,
        "thumnInHizb": 7,
        "startAyahId": 445,
        "endAyahId": 451,
        "surah": 3,
        "ayahNo": 153,
        "preview": "إِذْ تُصْعِدُونَ وَلَا تَلْوُۥنَ"
      },
      {
        "thumnId": 56,
        "thumnInHizb": 8,
        "startAyahId": 452,
        "endAyahId": 462,
        "surah": 3,
        "ayahNo": 160,
        "preview": "إِنْ يَّنصُرْكُمُ اُ۬للَّهُ فَلَا"
      }
    ]
  },
  {
    "number": 8,
    "juz": 4,
    "startAyahId": 463,
    "endAyahId": 515,
    "ayahCount": 53,
    "startSurah": 3,
    "startAyahNo": 171,
    "endSurah": 4,
    "endAyahNo": 23,
    "startPage": 72,
    "endPage": 81,
    "surahs": [
      3,
      4
    ],
    "preview": "يَسْتَبْشِرُونَ بِنِعْمَةٖ مِّنَ اَ۬للَّهِ وَفَضْلٖ وَأَنَّ",
    "thumns": [
      {
        "thumnId": 57,
        "thumnInHizb": 1,
        "startAyahId": 463,
        "endAyahId": 472,
        "surah": 3,
        "ayahNo": 171,
        "preview": "يَسْتَبْشِرُونَ بِنِعْمَةٖ مِّنَ اَ۬للَّهِ"
      },
      {
        "thumnId": 58,
        "thumnInHizb": 2,
        "startAyahId": 473,
        "endAyahId": 477,
        "surah": 3,
        "ayahNo": 181,
        "preview": "لَّقَدْ سَمِعَ اَ۬للَّهُ قَوْلَ"
      },
      {
        "thumnId": 59,
        "thumnInHizb": 3,
        "startAyahId": 478,
        "endAyahId": 487,
        "surah": 3,
        "ayahNo": 186,
        "preview": "لَتُبْلَوُنَّ فِےٓ أَمْوَٰلِكُمْ وَأَنفُسِكُمْ"
      },
      {
        "thumnId": 60,
        "thumnInHizb": 4,
        "startAyahId": 488,
        "endAyahId": 497,
        "surah": 3,
        "ayahNo": 196,
        "preview": "لَا يَغُرَّنَّكَ تَقَلُّبُ اُ۬لذِينَ"
      },
      {
        "thumnId": 61,
        "thumnInHizb": 5,
        "startAyahId": 498,
        "endAyahId": 502,
        "surah": 4,
        "ayahNo": 6,
        "preview": "وَابْتَلُواْ اُ۬لْيَتَٰم۪ىٰ حَتَّىٰٓ إِذَا"
      },
      {
        "thumnId": 62,
        "thumnInHizb": 6,
        "startAyahId": 503,
        "endAyahId": 504,
        "surah": 4,
        "ayahNo": 11,
        "preview": "يُوصِيكُمُ اُ۬للَّهُ فِےٓ أَوْلَٰدِكُمْۖ"
      },
      {
        "thumnId": 63,
        "thumnInHizb": 7,
        "startAyahId": 505,
        "endAyahId": 510,
        "surah": 4,
        "ayahNo": 13,
        "preview": "تِلْكَ حُدُودُ اُ۬للَّهِۖ وَمَنْ"
      },
      {
        "thumnId": 64,
        "thumnInHizb": 8,
        "startAyahId": 511,
        "endAyahId": 515,
        "surah": 4,
        "ayahNo": 19,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      }
    ]
  },
  {
    "number": 9,
    "juz": 5,
    "startAyahId": 516,
    "endAyahId": 577,
    "ayahCount": 62,
    "startSurah": 4,
    "startAyahNo": 24,
    "endSurah": 4,
    "endAyahNo": 85,
    "startPage": 82,
    "endPage": 91,
    "surahs": [
      4
    ],
    "preview": "وَالْمُحْصَنَٰتُ مِنَ اَ۬لنِّسَآءِ الَّا مَا مَلَكَتَ",
    "thumns": [
      {
        "thumnId": 65,
        "thumnInHizb": 1,
        "startAyahId": 516,
        "endAyahId": 520,
        "surah": 4,
        "ayahNo": 24,
        "preview": "وَالْمُحْصَنَٰتُ مِنَ اَ۬لنِّسَآءِ الَّا"
      },
      {
        "thumnId": 66,
        "thumnInHizb": 2,
        "startAyahId": 521,
        "endAyahId": 527,
        "surah": 4,
        "ayahNo": 29,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 67,
        "thumnInHizb": 3,
        "startAyahId": 528,
        "endAyahId": 536,
        "surah": 4,
        "ayahNo": 36,
        "preview": "وَاعْبُدُواْ اُ۬للَّهَۖ وَلَا تُشْرِكُواْ"
      },
      {
        "thumnId": 68,
        "thumnInHizb": 4,
        "startAyahId": 537,
        "endAyahId": 548,
        "surah": 4,
        "ayahNo": 45,
        "preview": "مِّنَ اَ۬لذِينَ هَادُواْ يُحَرِّفُونَ"
      },
      {
        "thumnId": 69,
        "thumnInHizb": 5,
        "startAyahId": 549,
        "endAyahId": 555,
        "surah": 4,
        "ayahNo": 57,
        "preview": "اِنَّ اَ۬للَّهَ يَامُرُكُمُۥٓ أَن"
      },
      {
        "thumnId": 70,
        "thumnInHizb": 6,
        "startAyahId": 556,
        "endAyahId": 564,
        "surah": 4,
        "ayahNo": 64,
        "preview": "فَلَا وَرَبِّكَ لَا يُومِنُونَ"
      },
      {
        "thumnId": 71,
        "thumnInHizb": 7,
        "startAyahId": 565,
        "endAyahId": 569,
        "surah": 4,
        "ayahNo": 73,
        "preview": "فَلْيُقَٰتِلْ فِے سَبِيلِ اِ۬للَّهِ"
      },
      {
        "thumnId": 72,
        "thumnInHizb": 8,
        "startAyahId": 570,
        "endAyahId": 577,
        "surah": 4,
        "ayahNo": 78,
        "preview": "مَّآ أَصَابَكَ مِنْ حَسَنَةٖ"
      }
    ]
  },
  {
    "number": 10,
    "juz": 5,
    "startAyahId": 578,
    "endAyahId": 638,
    "ayahCount": 61,
    "startSurah": 4,
    "startAyahNo": 86,
    "endSurah": 4,
    "endAyahNo": 146,
    "startPage": 92,
    "endPage": 101,
    "surahs": [
      4
    ],
    "preview": "اِ۬للَّهُ لَآ إِلَٰهَ إِلَّا هُوَۖ لَيَجْمَعَنَّكُمُۥٓ",
    "thumns": [
      {
        "thumnId": 73,
        "thumnInHizb": 1,
        "startAyahId": 578,
        "endAyahId": 582,
        "surah": 4,
        "ayahNo": 86,
        "preview": "اِ۬للَّهُ لَآ إِلَٰهَ إِلَّا"
      },
      {
        "thumnId": 74,
        "thumnInHizb": 2,
        "startAyahId": 583,
        "endAyahId": 590,
        "surah": 4,
        "ayahNo": 91,
        "preview": "وَمَا كَانَ لِمُومِنٍ اَنْ"
      },
      {
        "thumnId": 75,
        "thumnInHizb": 3,
        "startAyahId": 591,
        "endAyahId": 595,
        "surah": 4,
        "ayahNo": 99,
        "preview": "وَمَنْ يُّهَاجِرْ فِے سَبِيلِ"
      },
      {
        "thumnId": 76,
        "thumnInHizb": 4,
        "startAyahId": 596,
        "endAyahId": 604,
        "surah": 4,
        "ayahNo": 104,
        "preview": "اِنَّآ أَنزَلْنَآ إِلَيْكَ اَ۬لْكِتَٰبَ"
      },
      {
        "thumnId": 77,
        "thumnInHizb": 5,
        "startAyahId": 605,
        "endAyahId": 614,
        "surah": 4,
        "ayahNo": 113,
        "preview": "لَّا خَيْرَ فِے كَثِيرٖ"
      },
      {
        "thumnId": 78,
        "thumnInHizb": 6,
        "startAyahId": 615,
        "endAyahId": 620,
        "surah": 4,
        "ayahNo": 123,
        "preview": "وَمَنْ يَّعْمَلْ مِنَ اَ۬لصَّٰلِحَٰتِ"
      },
      {
        "thumnId": 79,
        "thumnInHizb": 7,
        "startAyahId": 621,
        "endAyahId": 630,
        "surah": 4,
        "ayahNo": 129,
        "preview": "وَإِنْ يَّتَفَرَّقَا يُغْنِ اِ۬للَّهُ"
      },
      {
        "thumnId": 80,
        "thumnInHizb": 8,
        "startAyahId": 631,
        "endAyahId": 638,
        "surah": 4,
        "ayahNo": 139,
        "preview": "وَقَدْ نُزِّلَ عَلَيْكُمْ فِے"
      }
    ]
  },
  {
    "number": 11,
    "juz": 6,
    "startAyahId": 639,
    "endAyahId": 691,
    "ayahCount": 53,
    "startSurah": 4,
    "startAyahNo": 147,
    "endSurah": 5,
    "endAyahNo": 24,
    "startPage": 102,
    "endPage": 111,
    "surahs": [
      4,
      5
    ],
    "preview": "لَّا يُحِبُّ اُ۬للَّهُ اُ۬لْجَهْرَ بِالسُّوٓءِ مِنَ",
    "thumns": [
      {
        "thumnId": 81,
        "thumnInHizb": 1,
        "startAyahId": 639,
        "endAyahId": 647,
        "surah": 4,
        "ayahNo": 147,
        "preview": "لَّا يُحِبُّ اُ۬للَّهُ اُ۬لْجَهْرَ"
      },
      {
        "thumnId": 82,
        "thumnInHizb": 2,
        "startAyahId": 648,
        "endAyahId": 656,
        "surah": 4,
        "ayahNo": 156,
        "preview": "وَقَوْلِهِمُۥٓ إِنَّا قَتَلْنَا اَ۬لْمَسِيحَ"
      },
      {
        "thumnId": 83,
        "thumnInHizb": 3,
        "startAyahId": 657,
        "endAyahId": 664,
        "surah": 4,
        "ayahNo": 165,
        "preview": "لَّٰكِنِ اِ۬للَّهُ يَشْهَدُ بِمَآ"
      },
      {
        "thumnId": 84,
        "thumnInHizb": 4,
        "startAyahId": 665,
        "endAyahId": 670,
        "surah": 4,
        "ayahNo": 173,
        "preview": "يَٰٓأَيُّهَا اَ۬لنَّاسُ قَدْ جَآءَكُم"
      },
      {
        "thumnId": 85,
        "thumnInHizb": 5,
        "startAyahId": 671,
        "endAyahId": 673,
        "surah": 5,
        "ayahNo": 4,
        "preview": "حُرِّمَتْ عَلَيْكُمُ اُ۬لْمَيْتَةُ وَالدَّمُ"
      },
      {
        "thumnId": 86,
        "thumnInHizb": 6,
        "startAyahId": 674,
        "endAyahId": 679,
        "surah": 5,
        "ayahNo": 7,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِذَا"
      },
      {
        "thumnId": 87,
        "thumnInHizb": 7,
        "startAyahId": 680,
        "endAyahId": 685,
        "surah": 5,
        "ayahNo": 13,
        "preview": "وَلَقَدَ اَخَذَ اَ۬للَّهُ مِيثَٰقَ"
      },
      {
        "thumnId": 88,
        "thumnInHizb": 8,
        "startAyahId": 686,
        "endAyahId": 691,
        "surah": 5,
        "ayahNo": 19,
        "preview": "لَّقَدْ كَفَرَ اَ۬لذِينَ قَالُوٓاْ"
      }
    ]
  },
  {
    "number": 12,
    "juz": 6,
    "startAyahId": 692,
    "endAyahId": 750,
    "ayahCount": 59,
    "startSurah": 5,
    "startAyahNo": 25,
    "endSurah": 5,
    "endAyahNo": 83,
    "startPage": 111,
    "endPage": 121,
    "surahs": [
      5
    ],
    "preview": "قَالَ رَجُلَٰنِ مِنَ اَ۬لذِينَ يَخَافُونَ أَنْعَمَ",
    "thumns": [
      {
        "thumnId": 89,
        "thumnInHizb": 1,
        "startAyahId": 692,
        "endAyahId": 700,
        "surah": 5,
        "ayahNo": 25,
        "preview": "قَالَ رَجُلَٰنِ مِنَ اَ۬لذِينَ"
      },
      {
        "thumnId": 90,
        "thumnInHizb": 2,
        "startAyahId": 701,
        "endAyahId": 709,
        "surah": 5,
        "ayahNo": 34,
        "preview": "مِنَ اَجْلِ ذَٰلِكَۖ كَتَبْنَا"
      },
      {
        "thumnId": 91,
        "thumnInHizb": 3,
        "startAyahId": 710,
        "endAyahId": 713,
        "surah": 5,
        "ayahNo": 43,
        "preview": "يَٰٓأَيُّهَا اَ۬لرَّسُولُ لَا يُحْزِنكَ"
      },
      {
        "thumnId": 92,
        "thumnInHizb": 4,
        "startAyahId": 714,
        "endAyahId": 717,
        "surah": 5,
        "ayahNo": 47,
        "preview": "وَكَتَبْنَا عَلَيْهِمْ فِيهَآ أَنَّ"
      },
      {
        "thumnId": 93,
        "thumnInHizb": 5,
        "startAyahId": 718,
        "endAyahId": 726,
        "surah": 5,
        "ayahNo": 51,
        "preview": "وَأَنُ اُ۟حْكُم بَيْنَهُم بِمَآ"
      },
      {
        "thumnId": 94,
        "thumnInHizb": 6,
        "startAyahId": 727,
        "endAyahId": 735,
        "surah": 5,
        "ayahNo": 60,
        "preview": "وَإِذَا نَادَيْتُمُۥٓ إِلَى اَ۬لصَّلَوٰةِ"
      },
      {
        "thumnId": 95,
        "thumnInHizb": 7,
        "startAyahId": 736,
        "endAyahId": 741,
        "surah": 5,
        "ayahNo": 69,
        "preview": "يَٰٓأَيُّهَا اَ۬لرَّسُولُ بَلِّغْ مَآ"
      },
      {
        "thumnId": 96,
        "thumnInHizb": 8,
        "startAyahId": 742,
        "endAyahId": 750,
        "surah": 5,
        "ayahNo": 75,
        "preview": "لَّقَدْ كَفَرَ اَ۬لذِينَ قَالُوٓاْ"
      }
    ]
  },
  {
    "number": 13,
    "juz": 7,
    "startAyahId": 751,
    "endAyahId": 825,
    "ayahCount": 75,
    "startSurah": 5,
    "startAyahNo": 84,
    "endSurah": 6,
    "endAyahNo": 36,
    "startPage": 121,
    "endPage": 131,
    "surahs": [
      5,
      6
    ],
    "preview": "لَتَجِدَنَّ أَشَدَّ اَ۬لنَّاسِ عَدَٰوَةٗ لِّلذِينَ ءَامَنُواْ",
    "thumns": [
      {
        "thumnId": 97,
        "thumnInHizb": 1,
        "startAyahId": 751,
        "endAyahId": 758,
        "surah": 5,
        "ayahNo": 84,
        "preview": "لَتَجِدَنَّ أَشَدَّ اَ۬لنَّاسِ عَدَٰوَةٗ"
      },
      {
        "thumnId": 98,
        "thumnInHizb": 2,
        "startAyahId": 759,
        "endAyahId": 765,
        "surah": 5,
        "ayahNo": 92,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِنَّمَا"
      },
      {
        "thumnId": 99,
        "thumnInHizb": 3,
        "startAyahId": 766,
        "endAyahId": 774,
        "surah": 5,
        "ayahNo": 99,
        "preview": "جَعَلَ اَ۬للَّهُ اُ۬لْكَعْبَةَ اَ۬لْبَيْتَ"
      },
      {
        "thumnId": 100,
        "thumnInHizb": 4,
        "startAyahId": 775,
        "endAyahId": 779,
        "surah": 5,
        "ayahNo": 108,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ شَهَٰدَةُ"
      },
      {
        "thumnId": 101,
        "thumnInHizb": 5,
        "startAyahId": 780,
        "endAyahId": 789,
        "surah": 5,
        "ayahNo": 113,
        "preview": "وَإِذَ اَوْحَيْتُ إِلَى اَ۬لْحَوَارِيِّۧنَ"
      },
      {
        "thumnId": 102,
        "thumnInHizb": 6,
        "startAyahId": 790,
        "endAyahId": 802,
        "surah": 6,
        "ayahNo": 1,
        "preview": "اِ۬لْحَمْدُ لِلهِ اِ۬لذِے خَلَقَ"
      },
      {
        "thumnId": 103,
        "thumnInHizb": 7,
        "startAyahId": 803,
        "endAyahId": 815,
        "surah": 6,
        "ayahNo": 14,
        "preview": "وَلَهُۥ مَا سَكَنَ فِے"
      },
      {
        "thumnId": 104,
        "thumnInHizb": 8,
        "startAyahId": 816,
        "endAyahId": 825,
        "surah": 6,
        "ayahNo": 27,
        "preview": "وَهُمْ يَنْهَوْنَ عَنْهُ وَيَنْـَٔوْنَ"
      }
    ]
  },
  {
    "number": 14,
    "juz": 7,
    "startAyahId": 826,
    "endAyahId": 900,
    "ayahCount": 75,
    "startSurah": 6,
    "startAyahNo": 37,
    "endSurah": 6,
    "endAyahNo": 111,
    "startPage": 132,
    "endPage": 141,
    "surahs": [
      6
    ],
    "preview": "إِنَّمَا يَسْتَجِيبُ اُ۬لذِينَ يَسْمَعُونَۖ وَالْمَوْت۪ىٰ يَبْعَثُهُمُ",
    "thumns": [
      {
        "thumnId": 105,
        "thumnInHizb": 1,
        "startAyahId": 826,
        "endAyahId": 837,
        "surah": 6,
        "ayahNo": 37,
        "preview": "إِنَّمَا يَسْتَجِيبُ اُ۬لذِينَ يَسْمَعُونَۖ"
      },
      {
        "thumnId": 106,
        "thumnInHizb": 2,
        "startAyahId": 838,
        "endAyahId": 848,
        "surah": 6,
        "ayahNo": 49,
        "preview": "وَمَا نُرْسِلُ اُ۬لْمُرْسَلِينَ إِلَّا"
      },
      {
        "thumnId": 107,
        "thumnInHizb": 3,
        "startAyahId": 849,
        "endAyahId": 858,
        "surah": 6,
        "ayahNo": 60,
        "preview": "وَعِندَهُۥ مَفَاتِحُ اُ۬لْغَيْبِ لَا"
      },
      {
        "thumnId": 108,
        "thumnInHizb": 4,
        "startAyahId": 859,
        "endAyahId": 869,
        "surah": 6,
        "ayahNo": 70,
        "preview": "وَذَرِ اِ۬لذِينَ اَ۪تَّخَذُواْ دِينَهُمْ"
      },
      {
        "thumnId": 109,
        "thumnInHizb": 5,
        "startAyahId": 870,
        "endAyahId": 880,
        "surah": 6,
        "ayahNo": 81,
        "preview": "وَحَآجَّهُۥ قَوْمُهُۥۖ قَالَ أَتُحَٰٓجُّونِے"
      },
      {
        "thumnId": 110,
        "thumnInHizb": 6,
        "startAyahId": 881,
        "endAyahId": 884,
        "surah": 6,
        "ayahNo": 92,
        "preview": "وَمَا قَدَرُواْ اُ۬للَّهَ حَقَّ"
      },
      {
        "thumnId": 111,
        "thumnInHizb": 7,
        "startAyahId": 885,
        "endAyahId": 892,
        "surah": 6,
        "ayahNo": 96,
        "preview": "إِنَّ اَ۬للَّهَ فَٰلِقُ اُ۬لْحَبِّ"
      },
      {
        "thumnId": 112,
        "thumnInHizb": 8,
        "startAyahId": 893,
        "endAyahId": 900,
        "surah": 6,
        "ayahNo": 104,
        "preview": "لَّا تُدْرِكُهُ اُ۬لَابْصَٰرُۖ وَهُوَ"
      }
    ]
  },
  {
    "number": 15,
    "juz": 8,
    "startAyahId": 901,
    "endAyahId": 959,
    "ayahCount": 59,
    "startSurah": 6,
    "startAyahNo": 112,
    "endSurah": 7,
    "endAyahNo": 3,
    "startPage": 142,
    "endPage": 151,
    "surahs": [
      6,
      7
    ],
    "preview": "وَلَوَ اَنَّنَا نَزَّلْنَآ إِلَيْهِمُ اُ۬لْمَلَٰٓئِكَةَ وَكَلَّمَهُمُ",
    "thumns": [
      {
        "thumnId": 113,
        "thumnInHizb": 1,
        "startAyahId": 901,
        "endAyahId": 909,
        "surah": 6,
        "ayahNo": 112,
        "preview": "وَلَوَ اَنَّنَا نَزَّلْنَآ إِلَيْهِمُ"
      },
      {
        "thumnId": 114,
        "thumnInHizb": 2,
        "startAyahId": 910,
        "endAyahId": 916,
        "surah": 6,
        "ayahNo": 121,
        "preview": "وَذَرُواْ ظَٰهِرَ اَ۬لِاثْمِ وَبَاطِنَهُۥٓۖ"
      },
      {
        "thumnId": 115,
        "thumnInHizb": 3,
        "startAyahId": 917,
        "endAyahId": 924,
        "surah": 6,
        "ayahNo": 128,
        "preview": "لَهُمْ دَارُ اُ۬لسَّلَٰمِ عِندَ"
      },
      {
        "thumnId": 116,
        "thumnInHizb": 4,
        "startAyahId": 925,
        "endAyahId": 929,
        "surah": 6,
        "ayahNo": 136,
        "preview": "قُلْ يَٰقَوْمِ اِ۪عْمَلُواْ عَلَىٰ"
      },
      {
        "thumnId": 117,
        "thumnInHizb": 5,
        "startAyahId": 930,
        "endAyahId": 934,
        "surah": 6,
        "ayahNo": 141,
        "preview": "قَدْ خَسِرَ اَ۬لذِينَ قَتَلُوٓاْ"
      },
      {
        "thumnId": 118,
        "thumnInHizb": 6,
        "startAyahId": 935,
        "endAyahId": 940,
        "surah": 6,
        "ayahNo": 146,
        "preview": "قُل لَّآ أَجِدُ فِے"
      },
      {
        "thumnId": 119,
        "thumnInHizb": 7,
        "startAyahId": 941,
        "endAyahId": 947,
        "surah": 6,
        "ayahNo": 152,
        "preview": "قُلْ تَعَالَوَاْ اَتْلُ مَا"
      },
      {
        "thumnId": 120,
        "thumnInHizb": 8,
        "startAyahId": 948,
        "endAyahId": 959,
        "surah": 6,
        "ayahNo": 159,
        "preview": "هَلْ يَنظُرُونَ إِلَّآ أَن"
      }
    ]
  },
  {
    "number": 16,
    "juz": 8,
    "startAyahId": 960,
    "endAyahId": 1042,
    "ayahCount": 83,
    "startSurah": 7,
    "startAyahNo": 4,
    "endSurah": 7,
    "endAyahNo": 86,
    "startPage": 151,
    "endPage": 161,
    "surahs": [
      7
    ],
    "preview": "فَمَا كَانَ دَعْو۪يٰهُمُۥٓ إِذْ جَآءَهُم بَأْسُنَآ",
    "thumns": [
      {
        "thumnId": 121,
        "thumnInHizb": 1,
        "startAyahId": 960,
        "endAyahId": 975,
        "surah": 7,
        "ayahNo": 4,
        "preview": "فَمَا كَانَ دَعْو۪يٰهُمُۥٓ إِذْ"
      },
      {
        "thumnId": 122,
        "thumnInHizb": 2,
        "startAyahId": 976,
        "endAyahId": 985,
        "surah": 7,
        "ayahNo": 20,
        "preview": "وَقَاسَمَهُمَآ إِنِّے لَكُمَا لَمِنَ"
      },
      {
        "thumnId": 123,
        "thumnInHizb": 3,
        "startAyahId": 986,
        "endAyahId": 993,
        "surah": 7,
        "ayahNo": 30,
        "preview": "قُلْ مَنْ حَرَّمَ زِينَةَ"
      },
      {
        "thumnId": 124,
        "thumnInHizb": 4,
        "startAyahId": 994,
        "endAyahId": 1001,
        "surah": 7,
        "ayahNo": 38,
        "preview": "وَقَالَتُ ا۟ول۪يٰهُمْ لِأُخْر۪يٰهُمْ فَمَا"
      },
      {
        "thumnId": 125,
        "thumnInHizb": 5,
        "startAyahId": 1002,
        "endAyahId": 1011,
        "surah": 7,
        "ayahNo": 46,
        "preview": "وَإِذَا صُرِفَتَ اَبْصَٰرُهُمْ تِلْقَآءَ"
      },
      {
        "thumnId": 126,
        "thumnInHizb": 6,
        "startAyahId": 1012,
        "endAyahId": 1023,
        "surah": 7,
        "ayahNo": 56,
        "preview": "وَهُوَ اَ۬لذِے يُرْسِلُ اُ۬لرِّيَٰحَ"
      },
      {
        "thumnId": 127,
        "thumnInHizb": 7,
        "startAyahId": 1024,
        "endAyahId": 1031,
        "surah": 7,
        "ayahNo": 68,
        "preview": "اَوَعَجِبْتُمُۥٓ أَن جَآءَكُمْ ذِكْرٞ"
      },
      {
        "thumnId": 128,
        "thumnInHizb": 8,
        "startAyahId": 1032,
        "endAyahId": 1042,
        "surah": 7,
        "ayahNo": 76,
        "preview": "فَعَقَرُواْ اُ۬لنَّاقَةَ وَعَتَوْاْ عَنَ"
      }
    ]
  },
  {
    "number": 17,
    "juz": 9,
    "startAyahId": 1043,
    "endAyahId": 1126,
    "ayahCount": 84,
    "startSurah": 7,
    "startAyahNo": 87,
    "endSurah": 7,
    "endAyahNo": 170,
    "startPage": 162,
    "endPage": 172,
    "surahs": [
      7
    ],
    "preview": "قَالَ اَ۬لْمَلَأُ اُ۬لذِينَ اَ۪سْتَكْبَرُواْ مِن قَوْمِهِۦ",
    "thumns": [
      {
        "thumnId": 129,
        "thumnInHizb": 1,
        "startAyahId": 1043,
        "endAyahId": 1054,
        "surah": 7,
        "ayahNo": 87,
        "preview": "قَالَ اَ۬لْمَلَأُ اُ۬لذِينَ اَ۪سْتَكْبَرُواْ"
      },
      {
        "thumnId": 130,
        "thumnInHizb": 2,
        "startAyahId": 1055,
        "endAyahId": 1071,
        "surah": 7,
        "ayahNo": 99,
        "preview": "أَوَلَمْ يَهْدِ لِلذِينَ يَرِثُونَ"
      },
      {
        "thumnId": 131,
        "thumnInHizb": 3,
        "startAyahId": 1072,
        "endAyahId": 1086,
        "surah": 7,
        "ayahNo": 116,
        "preview": "وَأَوْحَيْنَآ إِلَىٰ مُوس۪ىٰٓ أَنَ"
      },
      {
        "thumnId": 132,
        "thumnInHizb": 4,
        "startAyahId": 1087,
        "endAyahId": 1097,
        "surah": 7,
        "ayahNo": 131,
        "preview": "وَقَالُواْ مَهْمَا تَاتِنَا بِهِۦ"
      },
      {
        "thumnId": 133,
        "thumnInHizb": 5,
        "startAyahId": 1098,
        "endAyahId": 1104,
        "surah": 7,
        "ayahNo": 142,
        "preview": "وَوَٰعَدْنَا مُوس۪ىٰ ثَلَٰثِينَ لَيْلَةٗ"
      },
      {
        "thumnId": 134,
        "thumnInHizb": 6,
        "startAyahId": 1105,
        "endAyahId": 1111,
        "surah": 7,
        "ayahNo": 149,
        "preview": "وَلَمَّا سُقِطَ فِےٓ أَيْدِيهِمْ"
      },
      {
        "thumnId": 135,
        "thumnInHizb": 7,
        "startAyahId": 1112,
        "endAyahId": 1118,
        "surah": 7,
        "ayahNo": 156,
        "preview": "وَاكْتُبْ لَنَا فِے هَٰذِهِ"
      },
      {
        "thumnId": 136,
        "thumnInHizb": 8,
        "startAyahId": 1119,
        "endAyahId": 1126,
        "surah": 7,
        "ayahNo": 163,
        "preview": "وَسْـَٔلْهُمْ عَنِ اِ۬لْقَرْيَةِ اِ۬لتِے"
      }
    ]
  },
  {
    "number": 18,
    "juz": 9,
    "startAyahId": 1127,
    "endAyahId": 1202,
    "ayahCount": 76,
    "startSurah": 7,
    "startAyahNo": 171,
    "endSurah": 8,
    "endAyahNo": 40,
    "startPage": 173,
    "endPage": 181,
    "surahs": [
      7,
      8
    ],
    "preview": "وَإِذْ نَتَقْنَا اَ۬لْجَبَلَ فَوْقَهُمْ كَأَنَّهُۥ ظُلَّةٞ",
    "thumns": [
      {
        "thumnId": 137,
        "thumnInHizb": 1,
        "startAyahId": 1127,
        "endAyahId": 1134,
        "surah": 7,
        "ayahNo": 171,
        "preview": "وَإِذْ نَتَقْنَا اَ۬لْجَبَلَ فَوْقَهُمْ"
      },
      {
        "thumnId": 138,
        "thumnInHizb": 2,
        "startAyahId": 1135,
        "endAyahId": 1143,
        "surah": 7,
        "ayahNo": 179,
        "preview": "وَلَقَدْ ذَرَأْنَا لِجَهَنَّمَ كَثِيراٗ"
      },
      {
        "thumnId": 139,
        "thumnInHizb": 3,
        "startAyahId": 1144,
        "endAyahId": 1155,
        "surah": 7,
        "ayahNo": 188,
        "preview": "قُل لَّآ أَمْلِكُ لِنَفْسِے"
      },
      {
        "thumnId": 140,
        "thumnInHizb": 4,
        "startAyahId": 1156,
        "endAyahId": 1166,
        "surah": 7,
        "ayahNo": 200,
        "preview": "وَإِمَّا يَنزَغَنَّكَ مِنَ اَ۬لشَّيْطَٰنِ"
      },
      {
        "thumnId": 141,
        "thumnInHizb": 5,
        "startAyahId": 1167,
        "endAyahId": 1176,
        "surah": 8,
        "ayahNo": 5,
        "preview": "كَمَآ أَخْرَجَكَ رَبُّكَ مِنۢ"
      },
      {
        "thumnId": 142,
        "thumnInHizb": 6,
        "startAyahId": 1177,
        "endAyahId": 1183,
        "surah": 8,
        "ayahNo": 15,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِذَا"
      },
      {
        "thumnId": 143,
        "thumnInHizb": 7,
        "startAyahId": 1184,
        "endAyahId": 1192,
        "surah": 8,
        "ayahNo": 22,
        "preview": "إِنَّ شَرَّ اَ۬لدَّوَآبِّ عِندَ"
      },
      {
        "thumnId": 144,
        "thumnInHizb": 8,
        "startAyahId": 1193,
        "endAyahId": 1202,
        "surah": 8,
        "ayahNo": 31,
        "preview": "وَإِذَا تُتْل۪ىٰ عَلَيْهِمُۥٓ ءَايَٰتُنَا"
      }
    ]
  },
  {
    "number": 19,
    "juz": 10,
    "startAyahId": 1203,
    "endAyahId": 1271,
    "ayahCount": 69,
    "startSurah": 8,
    "startAyahNo": 41,
    "endSurah": 9,
    "endAyahNo": 33,
    "startPage": 182,
    "endPage": 192,
    "surahs": [
      8,
      9
    ],
    "preview": "وَاعْلَمُوٓاْ أَنَّمَا غَنِمْتُم مِّن شَےْءٖ فَأَنَّ",
    "thumns": [
      {
        "thumnId": 145,
        "thumnInHizb": 1,
        "startAyahId": 1203,
        "endAyahId": 1210,
        "surah": 8,
        "ayahNo": 41,
        "preview": "وَاعْلَمُوٓاْ أَنَّمَا غَنِمْتُم مِّن"
      },
      {
        "thumnId": 146,
        "thumnInHizb": 2,
        "startAyahId": 1211,
        "endAyahId": 1222,
        "surah": 8,
        "ayahNo": 49,
        "preview": "وَإِذْ زَيَّنَ لَهُمُ اُ۬لشَّيْطَٰنُ"
      },
      {
        "thumnId": 147,
        "thumnInHizb": 3,
        "startAyahId": 1223,
        "endAyahId": 1233,
        "surah": 8,
        "ayahNo": 61,
        "preview": "وَأَعِدُّواْ لَهُم مَّا اَ۪سْتَطَعْتُم"
      },
      {
        "thumnId": 148,
        "thumnInHizb": 4,
        "startAyahId": 1234,
        "endAyahId": 1242,
        "surah": 8,
        "ayahNo": 72,
        "preview": "وَإِنْ يُّرِيدُواْ خِيَانَتَكَ فَقَدْ"
      },
      {
        "thumnId": 149,
        "thumnInHizb": 5,
        "startAyahId": 1243,
        "endAyahId": 1249,
        "surah": 9,
        "ayahNo": 5,
        "preview": "فَإِذَا اَ۪نسَلَخَ اَ۬لَاشْهُرُ اُ۬لْحُرُمُ"
      },
      {
        "thumnId": 150,
        "thumnInHizb": 6,
        "startAyahId": 1250,
        "endAyahId": 1256,
        "surah": 9,
        "ayahNo": 12,
        "preview": "وَإِن نَّكَثُوٓاْ أَيْمَٰنَهُم مِّنۢ"
      },
      {
        "thumnId": 151,
        "thumnInHizb": 7,
        "startAyahId": 1257,
        "endAyahId": 1265,
        "surah": 9,
        "ayahNo": 19,
        "preview": "أَجَعَلْتُمْ سِقَايَةَ اَ۬لْحَآجِّ وَعِمَارَةَ"
      },
      {
        "thumnId": 152,
        "thumnInHizb": 8,
        "startAyahId": 1266,
        "endAyahId": 1271,
        "surah": 9,
        "ayahNo": 28,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِنَّمَا"
      }
    ]
  },
  {
    "number": 20,
    "juz": 10,
    "startAyahId": 1272,
    "endAyahId": 1331,
    "ayahCount": 60,
    "startSurah": 9,
    "startAyahNo": 34,
    "endSurah": 9,
    "endAyahNo": 93,
    "startPage": 192,
    "endPage": 201,
    "surahs": [
      9
    ],
    "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِنَّ كَثِيراٗ مِّنَ",
    "thumns": [
      {
        "thumnId": 153,
        "thumnInHizb": 1,
        "startAyahId": 1272,
        "endAyahId": 1277,
        "surah": 9,
        "ayahNo": 34,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِنَّ"
      },
      {
        "thumnId": 154,
        "thumnInHizb": 2,
        "startAyahId": 1278,
        "endAyahId": 1283,
        "surah": 9,
        "ayahNo": 40,
        "preview": "اِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ"
      },
      {
        "thumnId": 155,
        "thumnInHizb": 3,
        "startAyahId": 1284,
        "endAyahId": 1292,
        "surah": 9,
        "ayahNo": 46,
        "preview": "وَلَوَ اَرَادُواْ اُ۬لْخُرُوجَ لَأَعَدُّواْ"
      },
      {
        "thumnId": 156,
        "thumnInHizb": 4,
        "startAyahId": 1293,
        "endAyahId": 1298,
        "surah": 9,
        "ayahNo": 55,
        "preview": "فَلَا تُعْجِبْكَ أَمْوَٰلُهُمْ وَلَآ"
      },
      {
        "thumnId": 157,
        "thumnInHizb": 5,
        "startAyahId": 1299,
        "endAyahId": 1307,
        "surah": 9,
        "ayahNo": 61,
        "preview": "وَمِنْهُمُ اُ۬لذِينَ يُوذُونَ اَ۬لنَّبِےٓءَ"
      },
      {
        "thumnId": 158,
        "thumnInHizb": 6,
        "startAyahId": 1308,
        "endAyahId": 1313,
        "surah": 9,
        "ayahNo": 70,
        "preview": "أَلَمْ يَاتِهِمْ نَبَأُ اُ۬لذِينَ"
      },
      {
        "thumnId": 159,
        "thumnInHizb": 7,
        "startAyahId": 1314,
        "endAyahId": 1323,
        "surah": 9,
        "ayahNo": 76,
        "preview": "وَمِنْهُم مَّنْ عَٰهَدَ اَ۬للَّهَ"
      },
      {
        "thumnId": 160,
        "thumnInHizb": 8,
        "startAyahId": 1324,
        "endAyahId": 1331,
        "surah": 9,
        "ayahNo": 86,
        "preview": "وَلَا تُعْجِبْكَ أَمْوَٰلُهُمْ وَأَوْلَٰدُهُمُۥٓۖ"
      }
    ]
  },
  {
    "number": 21,
    "juz": 11,
    "startAyahId": 1332,
    "endAyahId": 1393,
    "ayahCount": 62,
    "startSurah": 9,
    "startAyahNo": 94,
    "endSurah": 10,
    "endAyahNo": 25,
    "startPage": 201,
    "endPage": 211,
    "surahs": [
      9,
      10
    ],
    "preview": "إِنَّمَا اَ۬لسَّبِيلُ عَلَى اَ۬لذِينَ يَسْتَٰذِنُونَكَ وَهُمُۥٓ",
    "thumns": [
      {
        "thumnId": 161,
        "thumnInHizb": 1,
        "startAyahId": 1332,
        "endAyahId": 1339,
        "surah": 9,
        "ayahNo": 94,
        "preview": "إِنَّمَا اَ۬لسَّبِيلُ عَلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 162,
        "thumnInHizb": 2,
        "startAyahId": 1340,
        "endAyahId": 1349,
        "surah": 9,
        "ayahNo": 102,
        "preview": "وَمِمَّنْ حَوْلَكُم مِّنَ اَ۬لَاعْرَابِ"
      },
      {
        "thumnId": 163,
        "thumnInHizb": 3,
        "startAyahId": 1350,
        "endAyahId": 1355,
        "surah": 9,
        "ayahNo": 112,
        "preview": "اِنَّ اَ۬للَّهَ اَ۪شْتَر۪ىٰ مِنَ"
      },
      {
        "thumnId": 164,
        "thumnInHizb": 4,
        "startAyahId": 1356,
        "endAyahId": 1361,
        "surah": 9,
        "ayahNo": 118,
        "preview": "لَّقَد تَّابَ اَ۬للَّهُ عَلَى"
      },
      {
        "thumnId": 165,
        "thumnInHizb": 5,
        "startAyahId": 1362,
        "endAyahId": 1370,
        "surah": 9,
        "ayahNo": 124,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ قَٰتِلُواْ"
      },
      {
        "thumnId": 166,
        "thumnInHizb": 6,
        "startAyahId": 1371,
        "endAyahId": 1378,
        "surah": 10,
        "ayahNo": 3,
        "preview": "اِنَّ رَبَّكُمُ اُ۬للَّهُ اُ۬لذِے"
      },
      {
        "thumnId": 167,
        "thumnInHizb": 7,
        "startAyahId": 1379,
        "endAyahId": 1386,
        "surah": 10,
        "ayahNo": 11,
        "preview": "وَلَوْ يُعَجِّلُ اُ۬للَّهُ لِلنَّاسِ"
      },
      {
        "thumnId": 168,
        "thumnInHizb": 8,
        "startAyahId": 1387,
        "endAyahId": 1393,
        "surah": 10,
        "ayahNo": 19,
        "preview": "وَمَا كَانَ اَ۬لنَّاسُ إِلَّآ"
      }
    ]
  },
  {
    "number": 22,
    "juz": 11,
    "startAyahId": 1394,
    "endAyahId": 1482,
    "ayahCount": 89,
    "startSurah": 10,
    "startAyahNo": 26,
    "endSurah": 11,
    "endAyahNo": 5,
    "startPage": 212,
    "endPage": 221,
    "surahs": [
      10,
      11
    ],
    "preview": "لِّلذِينَ أَحْسَنُواْ اُ۬لْحُسْن۪ىٰ وَزِيَادَةٞۖ وَلَا يَرْهَقُ",
    "thumns": [
      {
        "thumnId": 169,
        "thumnInHizb": 1,
        "startAyahId": 1394,
        "endAyahId": 1404,
        "surah": 10,
        "ayahNo": 26,
        "preview": "لِّلذِينَ أَحْسَنُواْ اُ۬لْحُسْن۪ىٰ وَزِيَادَةٞۖ"
      },
      {
        "thumnId": 170,
        "thumnInHizb": 2,
        "startAyahId": 1405,
        "endAyahId": 1416,
        "surah": 10,
        "ayahNo": 37,
        "preview": "وَمَا كَانَ هَٰذَا اَ۬لْقُرْءَانُ"
      },
      {
        "thumnId": 171,
        "thumnInHizb": 3,
        "startAyahId": 1417,
        "endAyahId": 1428,
        "surah": 10,
        "ayahNo": 49,
        "preview": "قُل لَّآ أَمْلِكُ لِنَفْسِے"
      },
      {
        "thumnId": 172,
        "thumnInHizb": 4,
        "startAyahId": 1429,
        "endAyahId": 1438,
        "surah": 10,
        "ayahNo": 61,
        "preview": "وَمَا تَكُونُ فِے شَأْنٖ"
      },
      {
        "thumnId": 173,
        "thumnInHizb": 5,
        "startAyahId": 1439,
        "endAyahId": 1450,
        "surah": 10,
        "ayahNo": 71,
        "preview": "وَاتْلُ عَلَيْهِمْ نَبَأَ نُوحٍ"
      },
      {
        "thumnId": 174,
        "thumnInHizb": 6,
        "startAyahId": 1451,
        "endAyahId": 1460,
        "surah": 10,
        "ayahNo": 83,
        "preview": "فَمَآ ءَامَنَ لِمُوس۪ىٰٓ إِلَّا"
      },
      {
        "thumnId": 175,
        "thumnInHizb": 7,
        "startAyahId": 1461,
        "endAyahId": 1471,
        "surah": 10,
        "ayahNo": 93,
        "preview": "وَلَقَدْ بَوَّأْنَا بَنِےٓ إِسْرَآءِيلَ"
      },
      {
        "thumnId": 176,
        "thumnInHizb": 8,
        "startAyahId": 1472,
        "endAyahId": 1482,
        "surah": 10,
        "ayahNo": 104,
        "preview": "قُلْ يَٰٓأَيُّهَا اَ۬لنَّاسُ إِن"
      }
    ]
  },
  {
    "number": 23,
    "juz": 12,
    "startAyahId": 1483,
    "endAyahId": 1559,
    "ayahCount": 77,
    "startSurah": 11,
    "startAyahNo": 6,
    "endSurah": 11,
    "endAyahNo": 82,
    "startPage": 222,
    "endPage": 231,
    "surahs": [
      11
    ],
    "preview": "وَمَا مِن دَآبَّةٖ فِے اِ۬لَارْضِ إِلَّا",
    "thumns": [
      {
        "thumnId": 177,
        "thumnInHizb": 1,
        "startAyahId": 1483,
        "endAyahId": 1491,
        "surah": 11,
        "ayahNo": 6,
        "preview": "وَمَا مِن دَآبَّةٖ فِے"
      },
      {
        "thumnId": 178,
        "thumnInHizb": 2,
        "startAyahId": 1492,
        "endAyahId": 1500,
        "surah": 11,
        "ayahNo": 15,
        "preview": "مَن كَانَ يُرِيدُ اُ۬لْحَيَوٰةَ"
      },
      {
        "thumnId": 179,
        "thumnInHizb": 3,
        "startAyahId": 1501,
        "endAyahId": 1508,
        "surah": 11,
        "ayahNo": 24,
        "preview": "مَثَلُ اُ۬لْفَرِيقَيْنِ كَالَاعْم۪ىٰ وَالَاصَمِّ"
      },
      {
        "thumnId": 180,
        "thumnInHizb": 4,
        "startAyahId": 1509,
        "endAyahId": 1517,
        "surah": 11,
        "ayahNo": 32,
        "preview": "قَالُواْ يَٰنُوحُ قَدْ جَٰدَلْتَنَا"
      },
      {
        "thumnId": 181,
        "thumnInHizb": 5,
        "startAyahId": 1518,
        "endAyahId": 1529,
        "surah": 11,
        "ayahNo": 41,
        "preview": "وَقَالَ اَ۪رْكَبُواْ فِيهَا بِسْمِ"
      },
      {
        "thumnId": 182,
        "thumnInHizb": 6,
        "startAyahId": 1530,
        "endAyahId": 1537,
        "surah": 11,
        "ayahNo": 53,
        "preview": "قَالُواْ يَٰهُودُ مَا جِئْتَنَا"
      },
      {
        "thumnId": 183,
        "thumnInHizb": 7,
        "startAyahId": 1538,
        "endAyahId": 1548,
        "surah": 11,
        "ayahNo": 61,
        "preview": "قَالُواْ يَٰصَٰلِحُ قَدْ كُنتَ"
      },
      {
        "thumnId": 184,
        "thumnInHizb": 8,
        "startAyahId": 1549,
        "endAyahId": 1559,
        "surah": 11,
        "ayahNo": 72,
        "preview": "قَالُوٓاْ أَتَعْجَبِينَ مِنَ اَمْرِ"
      }
    ]
  },
  {
    "number": 24,
    "juz": 12,
    "startAyahId": 1560,
    "endAyahId": 1650,
    "ayahCount": 91,
    "startSurah": 11,
    "startAyahNo": 83,
    "endSurah": 12,
    "endAyahNo": 52,
    "startPage": 231,
    "endPage": 241,
    "surahs": [
      11,
      12
    ],
    "preview": "وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْباٗۖ قَالَ يَٰقَوْمِ",
    "thumns": [
      {
        "thumnId": 185,
        "thumnInHizb": 1,
        "startAyahId": 1560,
        "endAyahId": 1569,
        "surah": 11,
        "ayahNo": 83,
        "preview": "وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْباٗۖ"
      },
      {
        "thumnId": 186,
        "thumnInHizb": 2,
        "startAyahId": 1570,
        "endAyahId": 1581,
        "surah": 11,
        "ayahNo": 93,
        "preview": "وَيَٰقَوْمِ اِ۪عْمَلُواْ عَلَىٰ مَكَانَتِكُمُۥٓ"
      },
      {
        "thumnId": 187,
        "thumnInHizb": 3,
        "startAyahId": 1582,
        "endAyahId": 1593,
        "surah": 11,
        "ayahNo": 105,
        "preview": "يَوْمَ يَاتِۦ لَا تَكَلَّمُ"
      },
      {
        "thumnId": 188,
        "thumnInHizb": 4,
        "startAyahId": 1594,
        "endAyahId": 1607,
        "surah": 11,
        "ayahNo": 117,
        "preview": "وَمَا كَانَ رَبُّكَ لِيُهْلِكَ"
      },
      {
        "thumnId": 189,
        "thumnInHizb": 5,
        "startAyahId": 1608,
        "endAyahId": 1620,
        "surah": 12,
        "ayahNo": 10,
        "preview": "قَالَ قَآئِلٞ مِّنْهُمْ لَا"
      },
      {
        "thumnId": 190,
        "thumnInHizb": 6,
        "startAyahId": 1621,
        "endAyahId": 1630,
        "surah": 12,
        "ayahNo": 23,
        "preview": "وَرَٰوَدَتْهُ اُ۬لتِے هُوَ فِے"
      },
      {
        "thumnId": 191,
        "thumnInHizb": 7,
        "startAyahId": 1631,
        "endAyahId": 1639,
        "surah": 12,
        "ayahNo": 33,
        "preview": "قَالَ رَبِّ اِ۬لسِّجْنُ أَحَبُّ"
      },
      {
        "thumnId": 192,
        "thumnInHizb": 8,
        "startAyahId": 1640,
        "endAyahId": 1650,
        "surah": 12,
        "ayahNo": 42,
        "preview": "وَقَالَ لِلذِے ظَنَّ أَنَّهُۥ"
      }
    ]
  },
  {
    "number": 25,
    "juz": 13,
    "startAyahId": 1651,
    "endAyahId": 1729,
    "ayahCount": 79,
    "startSurah": 12,
    "startAyahNo": 53,
    "endSurah": 13,
    "endAyahNo": 20,
    "startPage": 242,
    "endPage": 251,
    "surahs": [
      12,
      13
    ],
    "preview": "وَمَآ أُبَرِّۓُ نَفْسِيَۖ إِنَّ اَ۬لنَّفْسَ لَأَمَّارَةُۢ",
    "thumns": [
      {
        "thumnId": 193,
        "thumnInHizb": 1,
        "startAyahId": 1651,
        "endAyahId": 1663,
        "surah": 12,
        "ayahNo": 53,
        "preview": "وَمَآ أُبَرِّۓُ نَفْسِيَۖ إِنَّ"
      },
      {
        "thumnId": 194,
        "thumnInHizb": 2,
        "startAyahId": 1664,
        "endAyahId": 1674,
        "surah": 12,
        "ayahNo": 66,
        "preview": "قَالَ لَنُ ا۟رْسِلَهُۥ مَعَكُمْ"
      },
      {
        "thumnId": 195,
        "thumnInHizb": 3,
        "startAyahId": 1675,
        "endAyahId": 1685,
        "surah": 12,
        "ayahNo": 77,
        "preview": "قَالُوٓاْ إِنْ يَّسْرِقْ فَقَدْ"
      },
      {
        "thumnId": 196,
        "thumnInHizb": 4,
        "startAyahId": 1686,
        "endAyahId": 1698,
        "surah": 12,
        "ayahNo": 88,
        "preview": "فَلَمَّا دَخَلُواْ عَلَيْهِ قَالُواْ"
      },
      {
        "thumnId": 197,
        "thumnInHizb": 5,
        "startAyahId": 1699,
        "endAyahId": 1708,
        "surah": 12,
        "ayahNo": 101,
        "preview": "رَبِّ قَدَ اٰتَيْتَنِے مِنَ"
      },
      {
        "thumnId": 198,
        "thumnInHizb": 6,
        "startAyahId": 1709,
        "endAyahId": 1713,
        "surah": 12,
        "ayahNo": 111,
        "preview": "لَقَدْ كَانَ فِے قَصَصِهِمْ"
      },
      {
        "thumnId": 199,
        "thumnInHizb": 7,
        "startAyahId": 1714,
        "endAyahId": 1723,
        "surah": 13,
        "ayahNo": 5,
        "preview": "وَإِن تَعْجَبْ فَعَجَبٞ قَوْلُهُمُۥٓ"
      },
      {
        "thumnId": 200,
        "thumnInHizb": 8,
        "startAyahId": 1724,
        "endAyahId": 1729,
        "surah": 13,
        "ayahNo": 15,
        "preview": "لَهُۥ دَعْوَةُ اُ۬لْحَقِّۖ وَالذِينَ"
      }
    ]
  },
  {
    "number": 26,
    "juz": 13,
    "startAyahId": 1730,
    "endAyahId": 1807,
    "ayahCount": 78,
    "startSurah": 13,
    "startAyahNo": 21,
    "endSurah": 14,
    "endAyahNo": 54,
    "startPage": 252,
    "endPage": 261,
    "surahs": [
      13,
      14
    ],
    "preview": "أَفَمَنْ يَّعْلَمُ أَنَّمَآ أُنزِلَ إِلَيْكَ مِن",
    "thumns": [
      {
        "thumnId": 201,
        "thumnInHizb": 1,
        "startAyahId": 1730,
        "endAyahId": 1739,
        "surah": 13,
        "ayahNo": 21,
        "preview": "أَفَمَنْ يَّعْلَمُ أَنَّمَآ أُنزِلَ"
      },
      {
        "thumnId": 202,
        "thumnInHizb": 2,
        "startAyahId": 1740,
        "endAyahId": 1744,
        "surah": 13,
        "ayahNo": 31,
        "preview": "كَذَٰلِكَ أَرْسَلْنَٰكَ فِےٓ أُمَّةٖ"
      },
      {
        "thumnId": 203,
        "thumnInHizb": 3,
        "startAyahId": 1745,
        "endAyahId": 1753,
        "surah": 13,
        "ayahNo": 36,
        "preview": "مَّثَلُ اُ۬لْجَنَّةِ اِ۬لتِے وُعِدَ"
      },
      {
        "thumnId": 204,
        "thumnInHizb": 4,
        "startAyahId": 1754,
        "endAyahId": 1765,
        "surah": 14,
        "ayahNo": 1,
        "preview": "أَلَٓر۪ۖ كِتَٰبٌ اَنزَلْنَٰهُ إِلَيْكَ"
      },
      {
        "thumnId": 205,
        "thumnInHizb": 5,
        "startAyahId": 1766,
        "endAyahId": 1774,
        "surah": 14,
        "ayahNo": 13,
        "preview": "قَالَتْ رُسُلُهُمُۥٓ أَفِے اِ۬للَّهِ"
      },
      {
        "thumnId": 206,
        "thumnInHizb": 6,
        "startAyahId": 1775,
        "endAyahId": 1782,
        "surah": 14,
        "ayahNo": 22,
        "preview": "أَلَمْ تَرَ أَنَّ اَ۬للَّهَ"
      },
      {
        "thumnId": 207,
        "thumnInHizb": 7,
        "startAyahId": 1783,
        "endAyahId": 1793,
        "surah": 14,
        "ayahNo": 30,
        "preview": "اَ۬لَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 208,
        "thumnInHizb": 8,
        "startAyahId": 1794,
        "endAyahId": 1807,
        "surah": 14,
        "ayahNo": 41,
        "preview": "اِ۬لْحَمْدُ لِلهِ اِ۬لذِے وَهَبَ"
      }
    ]
  },
  {
    "number": 27,
    "juz": 14,
    "startAyahId": 1808,
    "endAyahId": 1956,
    "ayahCount": 149,
    "startSurah": 15,
    "startAyahNo": 1,
    "endSurah": 16,
    "endAyahNo": 50,
    "startPage": 262,
    "endPage": 272,
    "surahs": [
      15,
      16
    ],
    "preview": "أَلَٓر۪ۖ تِلْكَ ءَايَٰتُ اُ۬لْكِتَٰبِ وَقُرْءَانٖ مُّبِينٖۖ",
    "thumns": [
      {
        "thumnId": 209,
        "thumnInHizb": 1,
        "startAyahId": 1808,
        "endAyahId": 1828,
        "surah": 15,
        "ayahNo": 1,
        "preview": "أَلَٓر۪ۖ تِلْكَ ءَايَٰتُ اُ۬لْكِتَٰبِ"
      },
      {
        "thumnId": 210,
        "thumnInHizb": 2,
        "startAyahId": 1829,
        "endAyahId": 1855,
        "surah": 15,
        "ayahNo": 22,
        "preview": "وَأَرْسَلْنَا اَ۬لرِّيَٰحَ لَوَٰقِحَ فَأَنزَلْنَا"
      },
      {
        "thumnId": 211,
        "thumnInHizb": 3,
        "startAyahId": 1856,
        "endAyahId": 1884,
        "surah": 15,
        "ayahNo": 49,
        "preview": "نَبِّۓْ عِبَادِيَ أَنِّيَ أَنَا"
      },
      {
        "thumnId": 212,
        "thumnInHizb": 4,
        "startAyahId": 1885,
        "endAyahId": 1906,
        "surah": 15,
        "ayahNo": 78,
        "preview": "وَإِن كَانَ أَصْحَٰبُ اُ۬لَايْكَةِ"
      },
      {
        "thumnId": 213,
        "thumnInHizb": 5,
        "startAyahId": 1907,
        "endAyahId": 1920,
        "surah": 16,
        "ayahNo": 1,
        "preview": "أَت۪ىٰٓ أَمْرُ اُ۬للَّهِ فَلَا"
      },
      {
        "thumnId": 214,
        "thumnInHizb": 6,
        "startAyahId": 1921,
        "endAyahId": 1935,
        "surah": 16,
        "ayahNo": 15,
        "preview": "وَأَلْق۪ىٰ فِے اِ۬لَارْضِ رَوَٰسِيَ"
      },
      {
        "thumnId": 215,
        "thumnInHizb": 7,
        "startAyahId": 1936,
        "endAyahId": 1943,
        "surah": 16,
        "ayahNo": 30,
        "preview": "وَقِيلَ لِلذِينَ اَ۪تَّقَوْاْ مَاذَآ"
      },
      {
        "thumnId": 216,
        "thumnInHizb": 8,
        "startAyahId": 1944,
        "endAyahId": 1956,
        "surah": 16,
        "ayahNo": 38,
        "preview": "وَأَقْسَمُواْ بِاللَّهِ جَهْدَ أَيْمَٰنِهِمْ"
      }
    ]
  },
  {
    "number": 28,
    "juz": 14,
    "startAyahId": 1957,
    "endAyahId": 2034,
    "ayahCount": 78,
    "startSurah": 16,
    "startAyahNo": 51,
    "endSurah": 16,
    "endAyahNo": 128,
    "startPage": 272,
    "endPage": 281,
    "surahs": [
      16
    ],
    "preview": "وَقَالَ اَ۬للَّهُ لَا تَتَّخِذُوٓاْ إِلَٰهَيْنِ اِ۪ثْنَيْنِۖ",
    "thumns": [
      {
        "thumnId": 217,
        "thumnInHizb": 1,
        "startAyahId": 1957,
        "endAyahId": 1968,
        "surah": 16,
        "ayahNo": 51,
        "preview": "وَقَالَ اَ۬للَّهُ لَا تَتَّخِذُوٓاْ"
      },
      {
        "thumnId": 218,
        "thumnInHizb": 2,
        "startAyahId": 1969,
        "endAyahId": 1976,
        "surah": 16,
        "ayahNo": 63,
        "preview": "تَاللَّهِ لَقَدَ اَرْسَلْنَآ إِلَىٰٓ"
      },
      {
        "thumnId": 219,
        "thumnInHizb": 3,
        "startAyahId": 1977,
        "endAyahId": 1984,
        "surah": 16,
        "ayahNo": 71,
        "preview": "وَاللَّهُ فَضَّلَ بَعْضَكُمْ عَلَىٰ"
      },
      {
        "thumnId": 220,
        "thumnInHizb": 4,
        "startAyahId": 1985,
        "endAyahId": 1995,
        "surah": 16,
        "ayahNo": 79,
        "preview": "أَلَمْ يَرَوِاْ اِلَى اَ۬لطَّيْرِ"
      },
      {
        "thumnId": 221,
        "thumnInHizb": 5,
        "startAyahId": 1996,
        "endAyahId": 2003,
        "surah": 16,
        "ayahNo": 90,
        "preview": "إِنَّ اَ۬للَّهَ يَامُرُ بِالْعَدْلِ"
      },
      {
        "thumnId": 222,
        "thumnInHizb": 6,
        "startAyahId": 2004,
        "endAyahId": 2016,
        "surah": 16,
        "ayahNo": 98,
        "preview": "فَإِذَا قَرَأْتَ اَ۬لْقُرْءَانَ فَاسْتَعِذْ"
      },
      {
        "thumnId": 223,
        "thumnInHizb": 7,
        "startAyahId": 2017,
        "endAyahId": 2025,
        "surah": 16,
        "ayahNo": 111,
        "preview": "يَوْمَ تَاتِے كُلُّ نَفْسٖ"
      },
      {
        "thumnId": 224,
        "thumnInHizb": 8,
        "startAyahId": 2026,
        "endAyahId": 2034,
        "surah": 16,
        "ayahNo": 120,
        "preview": "اِنَّ إِبْرَٰهِيمَ كَانَ أُمَّةٗ"
      }
    ]
  },
  {
    "number": 29,
    "juz": 15,
    "startAyahId": 2035,
    "endAyahId": 2132,
    "ayahCount": 98,
    "startSurah": 17,
    "startAyahNo": 1,
    "endSurah": 17,
    "endAyahNo": 98,
    "startPage": 282,
    "endPage": 292,
    "surahs": [
      17
    ],
    "preview": "سُبْحَٰنَ اَ۬لذِےٓ أَسْر۪ىٰ بِعَبْدِهِۦ لَيْلاٗ مِّنَ",
    "thumns": [
      {
        "thumnId": 225,
        "thumnInHizb": 1,
        "startAyahId": 2035,
        "endAyahId": 2044,
        "surah": 17,
        "ayahNo": 1,
        "preview": "سُبْحَٰنَ اَ۬لذِےٓ أَسْر۪ىٰ بِعَبْدِهِۦ"
      },
      {
        "thumnId": 226,
        "thumnInHizb": 2,
        "startAyahId": 2045,
        "endAyahId": 2056,
        "surah": 17,
        "ayahNo": 11,
        "preview": "وَيَدْعُ اُ۬لِانسَٰنُ بِالشَّرِّ دُعَآءَهُۥ"
      },
      {
        "thumnId": 227,
        "thumnInHizb": 3,
        "startAyahId": 2057,
        "endAyahId": 2069,
        "surah": 17,
        "ayahNo": 23,
        "preview": "وَقَض۪ىٰ رَبُّكَ أَلَّا تَعْبُدُوٓاْ"
      },
      {
        "thumnId": 228,
        "thumnInHizb": 4,
        "startAyahId": 2070,
        "endAyahId": 2083,
        "surah": 17,
        "ayahNo": 36,
        "preview": "وَلَا تَقْفُ مَا لَيْسَ"
      },
      {
        "thumnId": 229,
        "thumnInHizb": 5,
        "startAyahId": 2084,
        "endAyahId": 2094,
        "surah": 17,
        "ayahNo": 50,
        "preview": "قُلْ كُونُواْ حِجَارَةً اَوْ"
      },
      {
        "thumnId": 230,
        "thumnInHizb": 6,
        "startAyahId": 2095,
        "endAyahId": 2103,
        "surah": 17,
        "ayahNo": 61,
        "preview": "وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ اِ۟سْجُدُواْ"
      },
      {
        "thumnId": 231,
        "thumnInHizb": 7,
        "startAyahId": 2104,
        "endAyahId": 2118,
        "surah": 17,
        "ayahNo": 70,
        "preview": "وَلَقَدْ كَرَّمْنَا بَنِےٓ ءَادَمَ"
      },
      {
        "thumnId": 232,
        "thumnInHizb": 8,
        "startAyahId": 2119,
        "endAyahId": 2132,
        "surah": 17,
        "ayahNo": 85,
        "preview": "وَيَسْـَٔلُونَكَ عَنِ اِ۬لرُّوحِۖ قُلِ"
      }
    ]
  },
  {
    "number": 30,
    "juz": 15,
    "startAyahId": 2133,
    "endAyahId": 2217,
    "ayahCount": 85,
    "startSurah": 17,
    "startAyahNo": 99,
    "endSurah": 18,
    "endAyahNo": 73,
    "startPage": 292,
    "endPage": 301,
    "surahs": [
      17,
      18
    ],
    "preview": "اَوَلَمْ يَرَوَاْ اَنَّ اَ۬للَّهَ اَ۬لذِے خَلَقَ",
    "thumns": [
      {
        "thumnId": 233,
        "thumnInHizb": 1,
        "startAyahId": 2133,
        "endAyahId": 2144,
        "surah": 17,
        "ayahNo": 99,
        "preview": "اَوَلَمْ يَرَوَاْ اَنَّ اَ۬للَّهَ"
      },
      {
        "thumnId": 234,
        "thumnInHizb": 2,
        "startAyahId": 2145,
        "endAyahId": 2160,
        "surah": 18,
        "ayahNo": 1,
        "preview": "اِ۬لْحَمْدُ لِلهِ اِ۬لذِےٓ أَنزَلَ"
      },
      {
        "thumnId": 235,
        "thumnInHizb": 3,
        "startAyahId": 2161,
        "endAyahId": 2166,
        "surah": 18,
        "ayahNo": 17,
        "preview": "وَتَرَى اَ۬لشَّمْسَ إِذَا طَلَعَت"
      },
      {
        "thumnId": 236,
        "thumnInHizb": 4,
        "startAyahId": 2167,
        "endAyahId": 2173,
        "surah": 18,
        "ayahNo": 23,
        "preview": "فَلَا تُمَارِ فِيهِمُۥٓ إِلَّا"
      },
      {
        "thumnId": 237,
        "thumnInHizb": 5,
        "startAyahId": 2174,
        "endAyahId": 2184,
        "surah": 18,
        "ayahNo": 30,
        "preview": "اِنَّ اَ۬لذِينَ ءَامَنُواْ وَعَمِلُواْ"
      },
      {
        "thumnId": 238,
        "thumnInHizb": 6,
        "startAyahId": 2185,
        "endAyahId": 2192,
        "surah": 18,
        "ayahNo": 41,
        "preview": "وَأُحِيطَ بِثُمُرِهِۦ فَأَصْبَحَ يُقَلِّبُ"
      },
      {
        "thumnId": 239,
        "thumnInHizb": 7,
        "startAyahId": 2193,
        "endAyahId": 2201,
        "surah": 18,
        "ayahNo": 49,
        "preview": "وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ اِ۟سْجُدُواْ"
      },
      {
        "thumnId": 240,
        "thumnInHizb": 8,
        "startAyahId": 2202,
        "endAyahId": 2217,
        "surah": 18,
        "ayahNo": 58,
        "preview": "وَتِلْكَ اَ۬لْقُر۪ىٰٓ أَهْلَكْنَٰهُمْ لَمَّا"
      }
    ]
  },
  {
    "number": 31,
    "juz": 16,
    "startAyahId": 2218,
    "endAyahId": 2348,
    "ayahCount": 131,
    "startSurah": 18,
    "startAyahNo": 74,
    "endSurah": 19,
    "endAyahNo": 99,
    "startPage": 302,
    "endPage": 312,
    "surahs": [
      18,
      19
    ],
    "preview": "قَالَ أَلَمَ اَقُل لَّكَ إِنَّكَ لَن",
    "thumns": [
      {
        "thumnId": 241,
        "thumnInHizb": 1,
        "startAyahId": 2218,
        "endAyahId": 2228,
        "surah": 18,
        "ayahNo": 74,
        "preview": "قَالَ أَلَمَ اَقُل لَّكَ"
      },
      {
        "thumnId": 242,
        "thumnInHizb": 2,
        "startAyahId": 2229,
        "endAyahId": 2241,
        "surah": 18,
        "ayahNo": 85,
        "preview": "قَالَ أَمَّا مَن ظَلَمَ"
      },
      {
        "thumnId": 243,
        "thumnInHizb": 3,
        "startAyahId": 2242,
        "endAyahId": 2254,
        "surah": 18,
        "ayahNo": 98,
        "preview": "اَفَحَسِبَ اَ۬لذِينَ كَفَرُوٓاْ أَنْ"
      },
      {
        "thumnId": 244,
        "thumnInHizb": 4,
        "startAyahId": 2255,
        "endAyahId": 2269,
        "surah": 19,
        "ayahNo": 6,
        "preview": "يَٰزَكَرِيَّآءُ اِ۪نَّا نُبَشِّرُكَ بِغُلَٰمٍ"
      },
      {
        "thumnId": 245,
        "thumnInHizb": 5,
        "startAyahId": 2270,
        "endAyahId": 2288,
        "surah": 19,
        "ayahNo": 21,
        "preview": "فَحَمَلَتْهُ فَانتَبَذَتْ بِهِۦ مَكَاناٗ"
      },
      {
        "thumnId": 246,
        "thumnInHizb": 6,
        "startAyahId": 2289,
        "endAyahId": 2307,
        "surah": 19,
        "ayahNo": 40,
        "preview": "وَاذْكُرْ فِے اِ۬لْكِتَٰبِ إِبْرَٰهِيمَ"
      },
      {
        "thumnId": 247,
        "thumnInHizb": 7,
        "startAyahId": 2308,
        "endAyahId": 2323,
        "surah": 19,
        "ayahNo": 59,
        "preview": "فَخَلَفَ مِنۢ بَعْدِهِمْ خَلْفٌ"
      },
      {
        "thumnId": 248,
        "thumnInHizb": 8,
        "startAyahId": 2324,
        "endAyahId": 2348,
        "surah": 19,
        "ayahNo": 75,
        "preview": "قُلْ مَن كَانَ فِے"
      }
    ]
  },
  {
    "number": 32,
    "juz": 16,
    "startAyahId": 2349,
    "endAyahId": 2482,
    "ayahCount": 134,
    "startSurah": 20,
    "startAyahNo": 1,
    "endSurah": 20,
    "endAyahNo": 134,
    "startPage": 312,
    "endPage": 321,
    "surahs": [
      20
    ],
    "preview": "طَه۪ۖ مَآ أَنزَلْنَا عَلَيْكَ اَ۬لْقُرْءَانَ لِتَشْق۪ىٰٓ",
    "thumns": [
      {
        "thumnId": 249,
        "thumnInHizb": 1,
        "startAyahId": 2349,
        "endAyahId": 2382,
        "surah": 20,
        "ayahNo": 1,
        "preview": "طَه۪ۖ مَآ أَنزَلْنَا عَلَيْكَ"
      },
      {
        "thumnId": 250,
        "thumnInHizb": 2,
        "startAyahId": 2383,
        "endAyahId": 2401,
        "surah": 20,
        "ayahNo": 35,
        "preview": "قَالَ قَدُ ا۟وتِيتَ سُؤْلَكَ"
      },
      {
        "thumnId": 251,
        "thumnInHizb": 3,
        "startAyahId": 2402,
        "endAyahId": 2418,
        "surah": 20,
        "ayahNo": 54,
        "preview": "مِنْهَا خَلَقْنَٰكُمْ وَفِيهَا نُعِيدُكُمْ"
      },
      {
        "thumnId": 252,
        "thumnInHizb": 4,
        "startAyahId": 2419,
        "endAyahId": 2428,
        "surah": 20,
        "ayahNo": 71,
        "preview": "قَالُواْ لَن نُّوثِرَكَ عَلَىٰ"
      },
      {
        "thumnId": 253,
        "thumnInHizb": 5,
        "startAyahId": 2429,
        "endAyahId": 2442,
        "surah": 20,
        "ayahNo": 81,
        "preview": "وَمَآ أَعْجَلَكَ عَن قَوْمِكَ"
      },
      {
        "thumnId": 254,
        "thumnInHizb": 6,
        "startAyahId": 2443,
        "endAyahId": 2455,
        "surah": 20,
        "ayahNo": 95,
        "preview": "قَالَ فَاذْهَبْ فَإِنَّ لَكَ"
      },
      {
        "thumnId": 255,
        "thumnInHizb": 7,
        "startAyahId": 2456,
        "endAyahId": 2471,
        "surah": 20,
        "ayahNo": 108,
        "preview": "وَعَنَتِ اِ۬لْوُجُوهُ لِلْحَيِّ اِ۬لْقَيُّومِۖ"
      },
      {
        "thumnId": 256,
        "thumnInHizb": 8,
        "startAyahId": 2472,
        "endAyahId": 2482,
        "surah": 20,
        "ayahNo": 124,
        "preview": "قَالَ كَذَٰلِكَ أَتَتْكَ ءَايَٰتُنَا"
      }
    ]
  },
  {
    "number": 33,
    "juz": 17,
    "startAyahId": 2483,
    "endAyahId": 2593,
    "ayahCount": 111,
    "startSurah": 21,
    "startAyahNo": 1,
    "endSurah": 21,
    "endAyahNo": 111,
    "startPage": 322,
    "endPage": 331,
    "surahs": [
      21
    ],
    "preview": "اَ۪قْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِے غَفْلَةٖ",
    "thumns": [
      {
        "thumnId": 257,
        "thumnInHizb": 1,
        "startAyahId": 2483,
        "endAyahId": 2496,
        "surah": 21,
        "ayahNo": 1,
        "preview": "اَ۪قْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ"
      },
      {
        "thumnId": 258,
        "thumnInHizb": 2,
        "startAyahId": 2497,
        "endAyahId": 2511,
        "surah": 21,
        "ayahNo": 15,
        "preview": "فَمَا زَالَت تِّلْكَ دَعْو۪يٰهُمْ"
      },
      {
        "thumnId": 259,
        "thumnInHizb": 3,
        "startAyahId": 2512,
        "endAyahId": 2523,
        "surah": 21,
        "ayahNo": 30,
        "preview": "أَوَلَمْ يَرَ اَ۬لذِينَ كَفَرُوٓاْ"
      },
      {
        "thumnId": 260,
        "thumnInHizb": 4,
        "startAyahId": 2524,
        "endAyahId": 2532,
        "surah": 21,
        "ayahNo": 42,
        "preview": "قُلْ مَنْ يَّكْلَؤُكُم بِاليْلِ"
      },
      {
        "thumnId": 261,
        "thumnInHizb": 5,
        "startAyahId": 2533,
        "endAyahId": 2553,
        "surah": 21,
        "ayahNo": 51,
        "preview": "وَلَقَدَ اٰتَيْنَآ إِبْرَٰهِيمَ رُشْدَهُۥ"
      },
      {
        "thumnId": 262,
        "thumnInHizb": 6,
        "startAyahId": 2554,
        "endAyahId": 2567,
        "surah": 21,
        "ayahNo": 72,
        "preview": "وَجَعَلْنَٰهُمُۥٓ أَئِمَّةٗ يَهْدُونَ بِأَمْرِنَاۖ"
      },
      {
        "thumnId": 263,
        "thumnInHizb": 7,
        "startAyahId": 2568,
        "endAyahId": 2581,
        "surah": 21,
        "ayahNo": 86,
        "preview": "وَذَا اَ۬لنُّونِ إِذ ذَّهَبَ"
      },
      {
        "thumnId": 264,
        "thumnInHizb": 8,
        "startAyahId": 2582,
        "endAyahId": 2593,
        "surah": 21,
        "ayahNo": 100,
        "preview": "إِنَّ اَ۬لذِينَ سَبَقَتْ لَهُم"
      }
    ]
  },
  {
    "number": 34,
    "juz": 17,
    "startAyahId": 2594,
    "endAyahId": 2669,
    "ayahCount": 76,
    "startSurah": 22,
    "startAyahNo": 1,
    "endSurah": 22,
    "endAyahNo": 76,
    "startPage": 332,
    "endPage": 341,
    "surahs": [
      22
    ],
    "preview": "يَٰٓأَيُّهَا اَ۬لنَّاسُ اُ۪تَّقُواْ رَبَّكُمُۥٓۖ إِنَّ زَلْزَلَةَ",
    "thumns": [
      {
        "thumnId": 265,
        "thumnInHizb": 1,
        "startAyahId": 2594,
        "endAyahId": 2603,
        "surah": 22,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا اَ۬لنَّاسُ اُ۪تَّقُواْ رَبَّكُمُۥٓۖ"
      },
      {
        "thumnId": 266,
        "thumnInHizb": 2,
        "startAyahId": 2604,
        "endAyahId": 2611,
        "surah": 22,
        "ayahNo": 11,
        "preview": "وَمِنَ اَ۬لنَّاسِ مَنْ يَّعْبُدُ"
      },
      {
        "thumnId": 267,
        "thumnInHizb": 3,
        "startAyahId": 2612,
        "endAyahId": 2620,
        "surah": 22,
        "ayahNo": 19,
        "preview": "هَٰذَٰنِ خَصْمَٰنِ اِ۪خْتَصَمُواْ فِے"
      },
      {
        "thumnId": 268,
        "thumnInHizb": 4,
        "startAyahId": 2621,
        "endAyahId": 2628,
        "surah": 22,
        "ayahNo": 28,
        "preview": "ذَٰلِكَۖ وَمَنْ يُّعَظِّمْ حُرُمَٰتِ"
      },
      {
        "thumnId": 269,
        "thumnInHizb": 5,
        "startAyahId": 2629,
        "endAyahId": 2639,
        "surah": 22,
        "ayahNo": 36,
        "preview": "إِنَّ اَ۬للَّهَ يُدَٰفِعُ عَنِ"
      },
      {
        "thumnId": 270,
        "thumnInHizb": 6,
        "startAyahId": 2640,
        "endAyahId": 2650,
        "surah": 22,
        "ayahNo": 47,
        "preview": "قُلْ يَٰٓأَيُّهَا اَ۬لنَّاسُ إِنَّمَآ"
      },
      {
        "thumnId": 271,
        "thumnInHizb": 7,
        "startAyahId": 2651,
        "endAyahId": 2662,
        "surah": 22,
        "ayahNo": 58,
        "preview": "ذَٰلِكَۖ وَمَنْ عَاقَبَ بِمِثْلِ"
      },
      {
        "thumnId": 272,
        "thumnInHizb": 8,
        "startAyahId": 2663,
        "endAyahId": 2669,
        "surah": 22,
        "ayahNo": 70,
        "preview": "وَإِذَا تُتْل۪ىٰ عَلَيْهِمُۥٓ ءَايَٰتُنَا"
      }
    ]
  },
  {
    "number": 35,
    "juz": 18,
    "startAyahId": 2670,
    "endAyahId": 2808,
    "ayahCount": 139,
    "startSurah": 23,
    "startAyahNo": 1,
    "endSurah": 24,
    "endAyahNo": 20,
    "startPage": 342,
    "endPage": 351,
    "surahs": [
      23,
      24
    ],
    "preview": "قَدَ اَفْلَحَ اَ۬لْمُومِنُونَۖ",
    "thumns": [
      {
        "thumnId": 273,
        "thumnInHizb": 1,
        "startAyahId": 2670,
        "endAyahId": 2692,
        "surah": 23,
        "ayahNo": 1,
        "preview": "قَدَ اَفْلَحَ اَ۬لْمُومِنُونَۖ"
      },
      {
        "thumnId": 274,
        "thumnInHizb": 2,
        "startAyahId": 2693,
        "endAyahId": 2707,
        "surah": 23,
        "ayahNo": 24,
        "preview": "فَقَالَ اَ۬لْمَلَؤُاْ اُ۬لذِينَ كَفَرُواْ"
      },
      {
        "thumnId": 275,
        "thumnInHizb": 3,
        "startAyahId": 2708,
        "endAyahId": 2726,
        "surah": 23,
        "ayahNo": 39,
        "preview": "قَالَ رَبِّ اِ۟نصُرْنِے بِمَا"
      },
      {
        "thumnId": 276,
        "thumnInHizb": 4,
        "startAyahId": 2727,
        "endAyahId": 2744,
        "surah": 23,
        "ayahNo": 58,
        "preview": "إِنَّ اَ۬لذِينَ هُم مِّنْ"
      },
      {
        "thumnId": 277,
        "thumnInHizb": 5,
        "startAyahId": 2745,
        "endAyahId": 2762,
        "surah": 23,
        "ayahNo": 76,
        "preview": "وَلَوْ رَحِمْنَٰهُمْ وَكَشَفْنَا مَا"
      },
      {
        "thumnId": 278,
        "thumnInHizb": 6,
        "startAyahId": 2763,
        "endAyahId": 2784,
        "surah": 23,
        "ayahNo": 94,
        "preview": "قُل رَّبِّ إِمَّا تُرِيَنِّے"
      },
      {
        "thumnId": 279,
        "thumnInHizb": 7,
        "startAyahId": 2785,
        "endAyahId": 2798,
        "surah": 23,
        "ayahNo": 116,
        "preview": "أَفَحَسِبْتُمُۥٓ أَنَّمَا خَلَقْنَٰكُمْ عَبَثاٗ"
      },
      {
        "thumnId": 280,
        "thumnInHizb": 8,
        "startAyahId": 2799,
        "endAyahId": 2808,
        "surah": 24,
        "ayahNo": 11,
        "preview": "اِنَّ اَ۬لذِينَ جَآءُو بِالِافْكِ"
      }
    ]
  },
  {
    "number": 36,
    "juz": 18,
    "startAyahId": 2809,
    "endAyahId": 2870,
    "ayahCount": 62,
    "startSurah": 24,
    "startAyahNo": 21,
    "endSurah": 25,
    "endAyahNo": 20,
    "startPage": 352,
    "endPage": 361,
    "surahs": [
      24,
      25
    ],
    "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا تَتَّبِعُواْ خُطْوَٰتِ",
    "thumns": [
      {
        "thumnId": 281,
        "thumnInHizb": 1,
        "startAyahId": 2809,
        "endAyahId": 2817,
        "surah": 24,
        "ayahNo": 21,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 282,
        "thumnInHizb": 2,
        "startAyahId": 2818,
        "endAyahId": 2822,
        "surah": 24,
        "ayahNo": 30,
        "preview": "قُل لِّلْمُومِنِينَ يَغُضُّواْ مِنَ"
      },
      {
        "thumnId": 283,
        "thumnInHizb": 3,
        "startAyahId": 2823,
        "endAyahId": 2829,
        "surah": 24,
        "ayahNo": 35,
        "preview": "اَ۬للَّهُ نُورُ اُ۬لسَّمَٰوَٰتِ وَالَارْضِۖ"
      },
      {
        "thumnId": 284,
        "thumnInHizb": 4,
        "startAyahId": 2830,
        "endAyahId": 2838,
        "surah": 24,
        "ayahNo": 42,
        "preview": "أَلَمْ تَرَ أَنَّ اَ۬للَّهَ"
      },
      {
        "thumnId": 285,
        "thumnInHizb": 5,
        "startAyahId": 2839,
        "endAyahId": 2845,
        "surah": 24,
        "ayahNo": 51,
        "preview": "وَأَقْسَمُواْ بِاللَّهِ جَهْدَ أَيْمَٰنِهِمْ"
      },
      {
        "thumnId": 286,
        "thumnInHizb": 6,
        "startAyahId": 2846,
        "endAyahId": 2848,
        "surah": 24,
        "ayahNo": 58,
        "preview": "وَالْقَوَٰعِدُ مِنَ اَ۬لنِّسَآءِ اِ۬لتِے"
      },
      {
        "thumnId": 287,
        "thumnInHizb": 7,
        "startAyahId": 2849,
        "endAyahId": 2859,
        "surah": 24,
        "ayahNo": 61,
        "preview": "لَّا تَجْعَلُواْ دُعَآءَ اَ۬لرَّسُولِ"
      },
      {
        "thumnId": 288,
        "thumnInHizb": 8,
        "startAyahId": 2860,
        "endAyahId": 2870,
        "surah": 25,
        "ayahNo": 10,
        "preview": "تَبَٰرَكَ اَ۬لذِےٓ إِن شَآءَ"
      }
    ]
  },
  {
    "number": 37,
    "juz": 19,
    "startAyahId": 2871,
    "endAyahId": 3037,
    "ayahCount": 167,
    "startSurah": 25,
    "startAyahNo": 21,
    "endSurah": 26,
    "endAyahNo": 110,
    "startPage": 362,
    "endPage": 371,
    "surahs": [
      25,
      26
    ],
    "preview": "وَقَالَ اَ۬لذِينَ لَا يَرْجُونَ لِقَآءَنَا لَوْلَآ",
    "thumns": [
      {
        "thumnId": 289,
        "thumnInHizb": 1,
        "startAyahId": 2871,
        "endAyahId": 2884,
        "surah": 25,
        "ayahNo": 21,
        "preview": "وَقَالَ اَ۬لذِينَ لَا يَرْجُونَ"
      },
      {
        "thumnId": 290,
        "thumnInHizb": 2,
        "startAyahId": 2885,
        "endAyahId": 2894,
        "surah": 25,
        "ayahNo": 35,
        "preview": "وَلَقَدَ اٰتَيْنَا مُوسَى اَ۬لْكِتَٰبَ"
      },
      {
        "thumnId": 291,
        "thumnInHizb": 3,
        "startAyahId": 2895,
        "endAyahId": 2910,
        "surah": 25,
        "ayahNo": 45,
        "preview": "اَلَمْ تَرَ إِلَىٰ رَبِّكَ"
      },
      {
        "thumnId": 292,
        "thumnInHizb": 4,
        "startAyahId": 2911,
        "endAyahId": 2927,
        "surah": 25,
        "ayahNo": 61,
        "preview": "تَبَٰرَكَ اَ۬لذِے جَعَلَ فِے"
      },
      {
        "thumnId": 293,
        "thumnInHizb": 5,
        "startAyahId": 2928,
        "endAyahId": 2950,
        "surah": 26,
        "ayahNo": 1,
        "preview": "طَسِٓمِّٓۖ تِلْكَ ءَايَٰتُ اُ۬لْكِتَٰبِ"
      },
      {
        "thumnId": 294,
        "thumnInHizb": 6,
        "startAyahId": 2951,
        "endAyahId": 2976,
        "surah": 26,
        "ayahNo": 24,
        "preview": "قَالَ لِمَنْ حَوْلَهُۥٓ أَلَا"
      },
      {
        "thumnId": 295,
        "thumnInHizb": 7,
        "startAyahId": 2977,
        "endAyahId": 3008,
        "surah": 26,
        "ayahNo": 50,
        "preview": "قَالُواْ لَا ضَيْرَۖ إِنَّآ"
      },
      {
        "thumnId": 296,
        "thumnInHizb": 8,
        "startAyahId": 3009,
        "endAyahId": 3037,
        "surah": 26,
        "ayahNo": 82,
        "preview": "وَالذِےٓ أَطْمَعُ أَنْ يَّغْفِرَ"
      }
    ]
  },
  {
    "number": 38,
    "juz": 19,
    "startAyahId": 3038,
    "endAyahId": 3210,
    "ayahCount": 173,
    "startSurah": 26,
    "startAyahNo": 111,
    "endSurah": 27,
    "endAyahNo": 57,
    "startPage": 371,
    "endPage": 381,
    "surahs": [
      26,
      27
    ],
    "preview": "قَالُوٓاْ أَنُومِنُ لَكَ وَاتَّبَعَكَ اَ۬لَارْذَلُونَۖ",
    "thumns": [
      {
        "thumnId": 297,
        "thumnInHizb": 1,
        "startAyahId": 3038,
        "endAyahId": 3072,
        "surah": 26,
        "ayahNo": 111,
        "preview": "قَالُوٓاْ أَنُومِنُ لَكَ وَاتَّبَعَكَ"
      },
      {
        "thumnId": 298,
        "thumnInHizb": 2,
        "startAyahId": 3073,
        "endAyahId": 3107,
        "surah": 26,
        "ayahNo": 146,
        "preview": "أَتُتْرَكُونَ فِے مَا هَٰهُنَآ"
      },
      {
        "thumnId": 299,
        "thumnInHizb": 3,
        "startAyahId": 3108,
        "endAyahId": 3136,
        "surah": 26,
        "ayahNo": 181,
        "preview": "أَوْفُواْ اُ۬لْكَيْلَۖ وَلَا تَكُونُواْ"
      },
      {
        "thumnId": 300,
        "thumnInHizb": 4,
        "startAyahId": 3137,
        "endAyahId": 3158,
        "surah": 26,
        "ayahNo": 210,
        "preview": "وَمَا تَنَزَّلَتْ بِهِ اِ۬لشَّيَٰطِينُ"
      },
      {
        "thumnId": 301,
        "thumnInHizb": 5,
        "startAyahId": 3159,
        "endAyahId": 3169,
        "surah": 27,
        "ayahNo": 6,
        "preview": "وَإِنَّكَ لَتُلَقَّى اَ۬لْقُرْءَانَ مِن"
      },
      {
        "thumnId": 302,
        "thumnInHizb": 6,
        "startAyahId": 3170,
        "endAyahId": 3179,
        "surah": 27,
        "ayahNo": 17,
        "preview": "وَحُشِرَ لِسُلَيْمَٰنَ جُنُودُهُۥ مِنَ"
      },
      {
        "thumnId": 303,
        "thumnInHizb": 7,
        "startAyahId": 3180,
        "endAyahId": 3194,
        "surah": 27,
        "ayahNo": 27,
        "preview": "قَالَ سَنَنظُرُ أَصَدَقْتَ أَمْ"
      },
      {
        "thumnId": 304,
        "thumnInHizb": 8,
        "startAyahId": 3195,
        "endAyahId": 3210,
        "surah": 27,
        "ayahNo": 42,
        "preview": "قَالَ نَكِّرُواْ لَهَا عَرْشَهَا"
      }
    ]
  },
  {
    "number": 39,
    "juz": 20,
    "startAyahId": 3211,
    "endAyahId": 3298,
    "ayahCount": 88,
    "startSurah": 27,
    "startAyahNo": 58,
    "endSurah": 28,
    "endAyahNo": 50,
    "startPage": 382,
    "endPage": 391,
    "surahs": [
      27,
      28
    ],
    "preview": "فَمَا كَانَ جَوَابَ قَوْمِهِۦٓ إِلَّآ أَن",
    "thumns": [
      {
        "thumnId": 305,
        "thumnInHizb": 1,
        "startAyahId": 3211,
        "endAyahId": 3220,
        "surah": 27,
        "ayahNo": 58,
        "preview": "فَمَا كَانَ جَوَابَ قَوْمِهِۦٓ"
      },
      {
        "thumnId": 306,
        "thumnInHizb": 2,
        "startAyahId": 3221,
        "endAyahId": 3236,
        "surah": 27,
        "ayahNo": 68,
        "preview": "بَلِ اِ۪دَّٰرَكَ عِلْمُهُمْ فِے"
      },
      {
        "thumnId": 307,
        "thumnInHizb": 3,
        "startAyahId": 3237,
        "endAyahId": 3248,
        "surah": 27,
        "ayahNo": 84,
        "preview": "وَإِذَا وَقَعَ اَ۬لْقَوْلُ عَلَيْهِمُۥٓ"
      },
      {
        "thumnId": 308,
        "thumnInHizb": 4,
        "startAyahId": 3249,
        "endAyahId": 3258,
        "surah": 28,
        "ayahNo": 1,
        "preview": "طَسِٓمِّٓۖ تِلْكَ ءَايَٰتُ اُ۬لْكِتَٰبِ"
      },
      {
        "thumnId": 309,
        "thumnInHizb": 5,
        "startAyahId": 3259,
        "endAyahId": 3268,
        "surah": 28,
        "ayahNo": 11,
        "preview": "وَحَرَّمْنَا عَلَيْهِ اِ۬لْمَرَاضِعَ مِن"
      },
      {
        "thumnId": 310,
        "thumnInHizb": 6,
        "startAyahId": 3269,
        "endAyahId": 3276,
        "surah": 28,
        "ayahNo": 21,
        "preview": "وَلَمَّا تَوَجَّهَ تِلْقَآءَ مَدْيَنَ"
      },
      {
        "thumnId": 311,
        "thumnInHizb": 7,
        "startAyahId": 3277,
        "endAyahId": 3286,
        "surah": 28,
        "ayahNo": 29,
        "preview": "فَلَمَّا قَض۪ىٰ مُوسَى اَ۬لَاجَلَ"
      },
      {
        "thumnId": 312,
        "thumnInHizb": 8,
        "startAyahId": 3287,
        "endAyahId": 3298,
        "surah": 28,
        "ayahNo": 39,
        "preview": "وَاسْتَكْبَرَ هُوَ وَجُنُودُهُۥ فِے"
      }
    ]
  },
  {
    "number": 40,
    "juz": 20,
    "startAyahId": 3299,
    "endAyahId": 3381,
    "ayahCount": 83,
    "startSurah": 28,
    "startAyahNo": 51,
    "endSurah": 29,
    "endAyahNo": 45,
    "startPage": 392,
    "endPage": 401,
    "surahs": [
      28,
      29
    ],
    "preview": "وَلَقَدْ وَصَّلْنَا لَهُمُ اُ۬لْقَوْلَ لَعَلَّهُمْ يَتَذَكَّرُونَۖ",
    "thumns": [
      {
        "thumnId": 313,
        "thumnInHizb": 1,
        "startAyahId": 3299,
        "endAyahId": 3310,
        "surah": 28,
        "ayahNo": 51,
        "preview": "وَلَقَدْ وَصَّلْنَا لَهُمُ اُ۬لْقَوْلَ"
      },
      {
        "thumnId": 314,
        "thumnInHizb": 2,
        "startAyahId": 3311,
        "endAyahId": 3323,
        "surah": 28,
        "ayahNo": 63,
        "preview": "قَالَ اَ۬لذِينَ حَقَّ عَلَيْهِمُ"
      },
      {
        "thumnId": 315,
        "thumnInHizb": 3,
        "startAyahId": 3324,
        "endAyahId": 3330,
        "surah": 28,
        "ayahNo": 76,
        "preview": "إِنَّ قَارُونَ كَانَ مِن"
      },
      {
        "thumnId": 316,
        "thumnInHizb": 4,
        "startAyahId": 3331,
        "endAyahId": 3342,
        "surah": 28,
        "ayahNo": 83,
        "preview": "تِلْكَ اَ۬لدَّارُ اُ۬لَاخِرَةُ نَجْعَلُهَا"
      },
      {
        "thumnId": 317,
        "thumnInHizb": 5,
        "startAyahId": 3343,
        "endAyahId": 3351,
        "surah": 29,
        "ayahNo": 7,
        "preview": "وَوَصَّيْنَا اَ۬لِانسَٰنَ بِوَٰلِدَيْهِ حُسْناٗۖ"
      },
      {
        "thumnId": 318,
        "thumnInHizb": 6,
        "startAyahId": 3352,
        "endAyahId": 3360,
        "surah": 29,
        "ayahNo": 16,
        "preview": "إِنَّمَا تَعْبُدُونَ مِن دُونِ"
      },
      {
        "thumnId": 319,
        "thumnInHizb": 7,
        "startAyahId": 3361,
        "endAyahId": 3371,
        "surah": 29,
        "ayahNo": 25,
        "preview": "فَـَٔامَنَ لَهُۥ لُوطٞۖ وَقَالَ"
      },
      {
        "thumnId": 320,
        "thumnInHizb": 8,
        "startAyahId": 3372,
        "endAyahId": 3381,
        "surah": 29,
        "ayahNo": 36,
        "preview": "وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْباٗ"
      }
    ]
  },
  {
    "number": 41,
    "juz": 21,
    "startAyahId": 3382,
    "endAyahId": 3484,
    "ayahCount": 103,
    "startSurah": 29,
    "startAyahNo": 46,
    "endSurah": 31,
    "endAyahNo": 20,
    "startPage": 402,
    "endPage": 413,
    "surahs": [
      29,
      30,
      31
    ],
    "preview": "وَلَا تُجَٰدِلُوٓاْ أَهْلَ اَ۬لْكِتَٰبِ إِلَّا بِالتِے",
    "thumns": [
      {
        "thumnId": 321,
        "thumnInHizb": 1,
        "startAyahId": 3382,
        "endAyahId": 3395,
        "surah": 29,
        "ayahNo": 46,
        "preview": "وَلَا تُجَٰدِلُوٓاْ أَهْلَ اَ۬لْكِتَٰبِ"
      },
      {
        "thumnId": 322,
        "thumnInHizb": 2,
        "startAyahId": 3396,
        "endAyahId": 3412,
        "surah": 29,
        "ayahNo": 60,
        "preview": "وَكَأَيِّن مِّن دَآبَّةٖ لَّا"
      },
      {
        "thumnId": 323,
        "thumnInHizb": 3,
        "startAyahId": 3413,
        "endAyahId": 3425,
        "surah": 30,
        "ayahNo": 8,
        "preview": "أَوَلَمْ يَسِيرُواْ فِے اِ۬لَارْضِ"
      },
      {
        "thumnId": 324,
        "thumnInHizb": 4,
        "startAyahId": 3426,
        "endAyahId": 3433,
        "surah": 30,
        "ayahNo": 21,
        "preview": "وَمِنَ اٰيَٰتِهِۦ خَلْقُ اُ۬لسَّمَٰوَٰتِ"
      },
      {
        "thumnId": 325,
        "thumnInHizb": 5,
        "startAyahId": 3434,
        "endAyahId": 3444,
        "surah": 30,
        "ayahNo": 29,
        "preview": "فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفاٗ"
      },
      {
        "thumnId": 326,
        "thumnInHizb": 6,
        "startAyahId": 3445,
        "endAyahId": 3457,
        "surah": 30,
        "ayahNo": 40,
        "preview": "ظَهَرَ اَ۬لْفَسَادُ فِے اِ۬لْبَرِّ"
      },
      {
        "thumnId": 327,
        "thumnInHizb": 7,
        "startAyahId": 3458,
        "endAyahId": 3473,
        "surah": 30,
        "ayahNo": 53,
        "preview": "اَ۬للَّهُ اُ۬لذِے خَلَقَكُم مِّن"
      },
      {
        "thumnId": 328,
        "thumnInHizb": 8,
        "startAyahId": 3474,
        "endAyahId": 3484,
        "surah": 31,
        "ayahNo": 10,
        "preview": "هَٰذَا خَلْقُ اُ۬للَّهِۖ فَأَرُونِے"
      }
    ]
  },
  {
    "number": 42,
    "juz": 21,
    "startAyahId": 3485,
    "endAyahId": 3557,
    "ayahCount": 73,
    "startSurah": 31,
    "startAyahNo": 21,
    "endSurah": 33,
    "endAyahNo": 30,
    "startPage": 413,
    "endPage": 421,
    "surahs": [
      31,
      32,
      33
    ],
    "preview": "وَمَنْ يُّسْلِمْ وَجْهَهُۥٓ إِلَى اَ۬للَّهِ وَهُوَ",
    "thumns": [
      {
        "thumnId": 329,
        "thumnInHizb": 1,
        "startAyahId": 3485,
        "endAyahId": 3495,
        "surah": 31,
        "ayahNo": 21,
        "preview": "وَمَنْ يُّسْلِمْ وَجْهَهُۥٓ إِلَى"
      },
      {
        "thumnId": 330,
        "thumnInHizb": 2,
        "startAyahId": 3496,
        "endAyahId": 3507,
        "surah": 31,
        "ayahNo": 32,
        "preview": "يَٰٓأَيُّهَا اَ۬لنَّاسُ اُ۪تَّقُواْ رَبَّكُمْ"
      },
      {
        "thumnId": 331,
        "thumnInHizb": 3,
        "startAyahId": 3508,
        "endAyahId": 3517,
        "surah": 32,
        "ayahNo": 11,
        "preview": "قُلْ يَتَوَفّ۪يٰكُم مَّلَكُ اُ۬لْمَوْتِ"
      },
      {
        "thumnId": 332,
        "thumnInHizb": 4,
        "startAyahId": 3518,
        "endAyahId": 3527,
        "surah": 32,
        "ayahNo": 21,
        "preview": "وَلَنُذِيقَنَّهُم مِّنَ اَ۬لْعَذَابِ اِ۬لَادْن۪ىٰ"
      },
      {
        "thumnId": 333,
        "thumnInHizb": 5,
        "startAyahId": 3528,
        "endAyahId": 3535,
        "surah": 33,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا‏ اَ۬لنَّبِےٓءُ اُ۪تَّقِ اِ۬للَّهَۖ"
      },
      {
        "thumnId": 334,
        "thumnInHizb": 6,
        "startAyahId": 3536,
        "endAyahId": 3544,
        "surah": 33,
        "ayahNo": 9,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ اُ۟ذْكُرُواْ"
      },
      {
        "thumnId": 335,
        "thumnInHizb": 7,
        "startAyahId": 3545,
        "endAyahId": 3551,
        "surah": 33,
        "ayahNo": 18,
        "preview": "قَدْ يَعْلَمُ اُ۬للَّهُ اُ۬لْمُعَوِّقِينَ"
      },
      {
        "thumnId": 336,
        "thumnInHizb": 8,
        "startAyahId": 3552,
        "endAyahId": 3557,
        "surah": 33,
        "ayahNo": 25,
        "preview": "وَرَدَّ اَ۬للَّهُ اُ۬لذِينَ كَفَرُواْ"
      }
    ]
  },
  {
    "number": 43,
    "juz": 22,
    "startAyahId": 3558,
    "endAyahId": 3623,
    "ayahCount": 66,
    "startSurah": 33,
    "startAyahNo": 31,
    "endSurah": 34,
    "endAyahNo": 23,
    "startPage": 422,
    "endPage": 431,
    "surahs": [
      33,
      34
    ],
    "preview": "وَمَنْ يَّقْنُتْ مِنكُنَّ لِلهِ وَرَسُولِهِۦ وَتَعْمَلْ",
    "thumns": [
      {
        "thumnId": 337,
        "thumnInHizb": 1,
        "startAyahId": 3558,
        "endAyahId": 3563,
        "surah": 33,
        "ayahNo": 31,
        "preview": "وَمَنْ يَّقْنُتْ مِنكُنَّ لِلهِ"
      },
      {
        "thumnId": 338,
        "thumnInHizb": 2,
        "startAyahId": 3564,
        "endAyahId": 3575,
        "surah": 33,
        "ayahNo": 37,
        "preview": "وَإِذْ تَقُولُ لِلذِےٓ أَنْعَمَ"
      },
      {
        "thumnId": 339,
        "thumnInHizb": 3,
        "startAyahId": 3576,
        "endAyahId": 3579,
        "surah": 33,
        "ayahNo": 49,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِذَا"
      },
      {
        "thumnId": 340,
        "thumnInHizb": 4,
        "startAyahId": 3580,
        "endAyahId": 3586,
        "surah": 33,
        "ayahNo": 53,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 341,
        "thumnInHizb": 5,
        "startAyahId": 3587,
        "endAyahId": 3598,
        "surah": 33,
        "ayahNo": 60,
        "preview": "لَّئِن لَّمْ يَنتَهِ اِ۬لْمُنَٰفِقُونَ"
      },
      {
        "thumnId": 342,
        "thumnInHizb": 6,
        "startAyahId": 3599,
        "endAyahId": 3609,
        "surah": 33,
        "ayahNo": 72,
        "preview": "اِنَّا عَرَضْنَا اَ۬لَامَانَةَ عَلَى"
      },
      {
        "thumnId": 343,
        "thumnInHizb": 7,
        "startAyahId": 3610,
        "endAyahId": 3617,
        "surah": 34,
        "ayahNo": 10,
        "preview": "وَلَقَدَ اٰتَيْنَا دَاوُۥدَ مِنَّا"
      },
      {
        "thumnId": 344,
        "thumnInHizb": 8,
        "startAyahId": 3618,
        "endAyahId": 3623,
        "surah": 34,
        "ayahNo": 18,
        "preview": "وَجَعَلْنَا بَيْنَهُمْ وَبَيْنَ اَ۬لْقُرَى"
      }
    ]
  },
  {
    "number": 44,
    "juz": 22,
    "startAyahId": 3624,
    "endAyahId": 3726,
    "ayahCount": 103,
    "startSurah": 34,
    "startAyahNo": 24,
    "endSurah": 36,
    "endAyahNo": 26,
    "startPage": 431,
    "endPage": 441,
    "surahs": [
      34,
      35,
      36
    ],
    "preview": "قُلْ مَنْ يَّرْزُقُكُم مِّنَ اَ۬لسَّمَٰوَٰتِ وَالَارْضِ",
    "thumns": [
      {
        "thumnId": 345,
        "thumnInHizb": 1,
        "startAyahId": 3624,
        "endAyahId": 3636,
        "surah": 34,
        "ayahNo": 24,
        "preview": "قُلْ مَنْ يَّرْزُقُكُم مِّنَ"
      },
      {
        "thumnId": 346,
        "thumnInHizb": 2,
        "startAyahId": 3637,
        "endAyahId": 3645,
        "surah": 34,
        "ayahNo": 37,
        "preview": "وَمَآ أَمْوَٰلُكُمْ وَلَآ أَوْلَٰدُكُم"
      },
      {
        "thumnId": 347,
        "thumnInHizb": 3,
        "startAyahId": 3646,
        "endAyahId": 3661,
        "surah": 34,
        "ayahNo": 46,
        "preview": "قُلِ اِنَّمَآ أَعِظُكُم بِوَٰحِدَةٍۖ"
      },
      {
        "thumnId": 348,
        "thumnInHizb": 4,
        "startAyahId": 3662,
        "endAyahId": 3668,
        "surah": 35,
        "ayahNo": 8,
        "preview": "اَفَمَن زُيِّنَ لَهُۥ سُوٓءُ"
      },
      {
        "thumnId": 349,
        "thumnInHizb": 5,
        "startAyahId": 3669,
        "endAyahId": 3684,
        "surah": 35,
        "ayahNo": 15,
        "preview": "يَٰٓأَيُّهَا اَ۬لنَّاسُ أَنتُمُ اُ۬لْفُقَرَآءُ"
      },
      {
        "thumnId": 350,
        "thumnInHizb": 6,
        "startAyahId": 3685,
        "endAyahId": 3694,
        "surah": 35,
        "ayahNo": 31,
        "preview": "وَالذِےٓ أَوْحَيْنَآ إِلَيْكَ مِنَ"
      },
      {
        "thumnId": 351,
        "thumnInHizb": 7,
        "startAyahId": 3695,
        "endAyahId": 3705,
        "surah": 35,
        "ayahNo": 41,
        "preview": "اِنَّ اَ۬للَّهَ يُمْسِكُ اُ۬لسَّمَٰوَٰتِ"
      },
      {
        "thumnId": 352,
        "thumnInHizb": 8,
        "startAyahId": 3706,
        "endAyahId": 3726,
        "surah": 36,
        "ayahNo": 6,
        "preview": "لَقَدْ حَقَّ اَ۬لْقَوْلُ عَلَىٰٓ"
      }
    ]
  },
  {
    "number": 45,
    "juz": 23,
    "startAyahId": 3727,
    "endAyahId": 3926,
    "ayahCount": 200,
    "startSurah": 36,
    "startAyahNo": 27,
    "endSurah": 37,
    "endAyahNo": 144,
    "startPage": 442,
    "endPage": 451,
    "surahs": [
      36,
      37
    ],
    "preview": "وَمَآ أَنزَلْنَا عَلَىٰ قَوْمِهِۦ مِنۢ بَعْدِهِۦ",
    "thumns": [
      {
        "thumnId": 353,
        "thumnInHizb": 1,
        "startAyahId": 3727,
        "endAyahId": 3744,
        "surah": 36,
        "ayahNo": 27,
        "preview": "وَمَآ أَنزَلْنَا عَلَىٰ قَوْمِهِۦ"
      },
      {
        "thumnId": 354,
        "thumnInHizb": 2,
        "startAyahId": 3745,
        "endAyahId": 3758,
        "surah": 36,
        "ayahNo": 45,
        "preview": "وَمَا تَاتِيهِم مِّنَ اٰيَةٖ"
      },
      {
        "thumnId": 355,
        "thumnInHizb": 3,
        "startAyahId": 3759,
        "endAyahId": 3778,
        "surah": 36,
        "ayahNo": 59,
        "preview": "أَلَمَ اَعْهَدِ اِلَيْكُمْ يَٰبَنِےٓ"
      },
      {
        "thumnId": 356,
        "thumnInHizb": 4,
        "startAyahId": 3779,
        "endAyahId": 3803,
        "surah": 36,
        "ayahNo": 79,
        "preview": "اِ۬لذِے جَعَلَ لَكُم مِّنَ"
      },
      {
        "thumnId": 357,
        "thumnInHizb": 5,
        "startAyahId": 3804,
        "endAyahId": 3832,
        "surah": 37,
        "ayahNo": 22,
        "preview": "اَ۟حْشُرُواْ اُ۬لذِينَ ظَلَمُواْ وَأَزْوَٰجَهُمْ"
      },
      {
        "thumnId": 358,
        "thumnInHizb": 6,
        "startAyahId": 3833,
        "endAyahId": 3864,
        "surah": 37,
        "ayahNo": 51,
        "preview": "قَالَ قَآئِلٞ مِّنْهُمُۥٓ إِنِّے"
      },
      {
        "thumnId": 359,
        "thumnInHizb": 7,
        "startAyahId": 3865,
        "endAyahId": 3895,
        "surah": 37,
        "ayahNo": 83,
        "preview": "وَإِنَّ مِن شِيعَتِهِۦ لَإِبْرَٰهِيمَ"
      },
      {
        "thumnId": 360,
        "thumnInHizb": 8,
        "startAyahId": 3896,
        "endAyahId": 3926,
        "surah": 37,
        "ayahNo": 114,
        "preview": "وَلَقَدْ مَنَنَّا عَلَىٰ مُوس۪ىٰ"
      }
    ]
  },
  {
    "number": 46,
    "juz": 23,
    "startAyahId": 3927,
    "endAyahId": 4080,
    "ayahCount": 154,
    "startSurah": 37,
    "startAyahNo": 145,
    "endSurah": 39,
    "endAyahNo": 30,
    "startPage": 451,
    "endPage": 461,
    "surahs": [
      37,
      38,
      39
    ],
    "preview": "فَنَبَذْنَٰهُ بِالْعَرَآءِ وَهُوَ سَقِيمٞۖ",
    "thumns": [
      {
        "thumnId": 361,
        "thumnInHizb": 1,
        "startAyahId": 3927,
        "endAyahId": 3964,
        "surah": 37,
        "ayahNo": 145,
        "preview": "فَنَبَذْنَٰهُ بِالْعَرَآءِ وَهُوَ سَقِيمٞۖ"
      },
      {
        "thumnId": 362,
        "thumnInHizb": 2,
        "startAyahId": 3965,
        "endAyahId": 3983,
        "surah": 38,
        "ayahNo": 1,
        "preview": "صَٓۖ وَالْقُرْءَانِ ذِے اِ۬لذِّكْرِۖ"
      },
      {
        "thumnId": 363,
        "thumnInHizb": 3,
        "startAyahId": 3984,
        "endAyahId": 3993,
        "surah": 38,
        "ayahNo": 20,
        "preview": "وَهَلَ اَت۪يٰكَ نَبَؤُاْ اُ۬لْخَصْمِ"
      },
      {
        "thumnId": 364,
        "thumnInHizb": 4,
        "startAyahId": 3994,
        "endAyahId": 4014,
        "surah": 38,
        "ayahNo": 30,
        "preview": "اِذْ عُرِضَ عَلَيْهِ بِالْعَشِيِّ"
      },
      {
        "thumnId": 365,
        "thumnInHizb": 5,
        "startAyahId": 4015,
        "endAyahId": 4046,
        "surah": 38,
        "ayahNo": 51,
        "preview": "وَعِندَهُمْ قَٰصِرَٰتُ اُ۬لطَّرْفِ أَتْرَابٌۖ"
      },
      {
        "thumnId": 366,
        "thumnInHizb": 6,
        "startAyahId": 4047,
        "endAyahId": 4058,
        "surah": 38,
        "ayahNo": 83,
        "preview": "قَالَ فَالْحَقَّ وَالْحَقَّ أَقُولُۖ"
      },
      {
        "thumnId": 367,
        "thumnInHizb": 7,
        "startAyahId": 4059,
        "endAyahId": 4069,
        "surah": 39,
        "ayahNo": 9,
        "preview": "وَإِذَا مَسَّ اَ۬لِانسَٰنَ ضُرّٞ"
      },
      {
        "thumnId": 368,
        "thumnInHizb": 8,
        "startAyahId": 4070,
        "endAyahId": 4080,
        "surah": 39,
        "ayahNo": 20,
        "preview": "أَلَمْ تَرَ أَنَّ اَ۬للَّهَ"
      }
    ]
  },
  {
    "number": 47,
    "juz": 24,
    "startAyahId": 4081,
    "endAyahId": 4162,
    "ayahCount": 82,
    "startSurah": 39,
    "startAyahNo": 31,
    "endSurah": 40,
    "endAyahNo": 40,
    "startPage": 462,
    "endPage": 471,
    "surahs": [
      39,
      40
    ],
    "preview": "فَمَنَ اَظْلَمُ مِمَّن كَذَبَ عَلَى اَ۬للَّهِ",
    "thumns": [
      {
        "thumnId": 369,
        "thumnInHizb": 1,
        "startAyahId": 4081,
        "endAyahId": 4089,
        "surah": 39,
        "ayahNo": 31,
        "preview": "فَمَنَ اَظْلَمُ مِمَّن كَذَبَ"
      },
      {
        "thumnId": 370,
        "thumnInHizb": 2,
        "startAyahId": 4090,
        "endAyahId": 4100,
        "surah": 39,
        "ayahNo": 40,
        "preview": "أَمِ اِ۪تَّخَذُواْ مِن دُونِ"
      },
      {
        "thumnId": 371,
        "thumnInHizb": 3,
        "startAyahId": 4101,
        "endAyahId": 4113,
        "surah": 39,
        "ayahNo": 51,
        "preview": "وَأَنِيبُوٓاْ إِلَىٰ رَبِّكُمْ وَأَسْلِمُواْ"
      },
      {
        "thumnId": 372,
        "thumnInHizb": 4,
        "startAyahId": 4114,
        "endAyahId": 4122,
        "surah": 39,
        "ayahNo": 64,
        "preview": "وَمَا قَدَرُواْ اُ۬للَّهَ حَقَّ"
      },
      {
        "thumnId": 373,
        "thumnInHizb": 5,
        "startAyahId": 4123,
        "endAyahId": 4131,
        "surah": 40,
        "ayahNo": 1,
        "preview": "ح۪مِٓۖ تَنزِيلُ اُ۬لْكِتَٰبِ مِنَ"
      },
      {
        "thumnId": 374,
        "thumnInHizb": 6,
        "startAyahId": 4132,
        "endAyahId": 4142,
        "surah": 40,
        "ayahNo": 10,
        "preview": "قَالُواْ رَبَّنَآ أَمَتَّنَا اَ۪ثْنَتَيْنِ"
      },
      {
        "thumnId": 375,
        "thumnInHizb": 7,
        "startAyahId": 4143,
        "endAyahId": 4151,
        "surah": 40,
        "ayahNo": 21,
        "preview": "أَوَلَمْ يَسِيرُواْ فِے اِ۬لَارْضِ"
      },
      {
        "thumnId": 376,
        "thumnInHizb": 8,
        "startAyahId": 4152,
        "endAyahId": 4162,
        "surah": 40,
        "ayahNo": 30,
        "preview": "وَقَالَ اَ۬لذِےٓ ءَامَنَ يَٰقَوْمِ"
      }
    ]
  },
  {
    "number": 48,
    "juz": 24,
    "startAyahId": 4163,
    "endAyahId": 4251,
    "ayahCount": 89,
    "startSurah": 40,
    "startAyahNo": 41,
    "endSurah": 41,
    "endAyahNo": 45,
    "startPage": 472,
    "endPage": 481,
    "surahs": [
      40,
      41
    ],
    "preview": "وَيَٰقَوْمِ مَا لِيَ أَدْعُوكُمُۥٓ إِلَى اَ۬لنَّجَوٰةِ",
    "thumns": [
      {
        "thumnId": 377,
        "thumnInHizb": 1,
        "startAyahId": 4163,
        "endAyahId": 4174,
        "surah": 40,
        "ayahNo": 41,
        "preview": "وَيَٰقَوْمِ مَا لِيَ أَدْعُوكُمُۥٓ"
      },
      {
        "thumnId": 378,
        "thumnInHizb": 2,
        "startAyahId": 4175,
        "endAyahId": 4187,
        "surah": 40,
        "ayahNo": 53,
        "preview": "وَلَقَدَ اٰتَيْنَا مُوسَى اَ۬لْهُد۪ىٰ"
      },
      {
        "thumnId": 379,
        "thumnInHizb": 3,
        "startAyahId": 4188,
        "endAyahId": 4199,
        "surah": 40,
        "ayahNo": 66,
        "preview": "قُلِ اِنِّے نُهِيتُ أَنَ"
      },
      {
        "thumnId": 380,
        "thumnInHizb": 4,
        "startAyahId": 4200,
        "endAyahId": 4213,
        "surah": 40,
        "ayahNo": 78,
        "preview": "اَ۬للَّهُ اُ۬لذِے جَعَلَ لَكُمُ"
      },
      {
        "thumnId": 381,
        "thumnInHizb": 5,
        "startAyahId": 4214,
        "endAyahId": 4221,
        "surah": 41,
        "ayahNo": 8,
        "preview": "قُلَ اَئِنَّكُمْ لَتَكْفُرُونَ بِالذِے"
      },
      {
        "thumnId": 382,
        "thumnInHizb": 6,
        "startAyahId": 4222,
        "endAyahId": 4229,
        "surah": 41,
        "ayahNo": 16,
        "preview": "وَأَمَّا ثَمُودُ فَهَدَيْنَٰهُمْ فَاسْتَحَبُّواْ"
      },
      {
        "thumnId": 383,
        "thumnInHizb": 7,
        "startAyahId": 4230,
        "endAyahId": 4242,
        "surah": 41,
        "ayahNo": 24,
        "preview": "وَقَيَّضْنَا لَهُمْ قُرَنَآءَ فَزَيَّنُواْ"
      },
      {
        "thumnId": 384,
        "thumnInHizb": 8,
        "startAyahId": 4243,
        "endAyahId": 4251,
        "surah": 41,
        "ayahNo": 37,
        "preview": "فَإِنِ اِ۪سْتَكْبَرُواْ فَالذِينَ عِندَ"
      }
    ]
  },
  {
    "number": 49,
    "juz": 25,
    "startAyahId": 4252,
    "endAyahId": 4331,
    "ayahCount": 80,
    "startSurah": 41,
    "startAyahNo": 46,
    "endSurah": 43,
    "endAyahNo": 22,
    "startPage": 482,
    "endPage": 491,
    "surahs": [
      41,
      42,
      43
    ],
    "preview": "إِلَيْهِ يُرَدُّ عِلْمُ اُ۬لسَّاعَةِۖ وَمَا تَخْرُجُ",
    "thumns": [
      {
        "thumnId": 385,
        "thumnInHizb": 1,
        "startAyahId": 4252,
        "endAyahId": 4261,
        "surah": 41,
        "ayahNo": 46,
        "preview": "إِلَيْهِ يُرَدُّ عِلْمُ اُ۬لسَّاعَةِۖ"
      },
      {
        "thumnId": 386,
        "thumnInHizb": 2,
        "startAyahId": 4262,
        "endAyahId": 4269,
        "surah": 42,
        "ayahNo": 3,
        "preview": "يَكَادُ اُ۬لسَّمَٰوَٰتُ يَتَفَطَّرْنَ مِن"
      },
      {
        "thumnId": 387,
        "thumnInHizb": 3,
        "startAyahId": 4270,
        "endAyahId": 4276,
        "surah": 42,
        "ayahNo": 11,
        "preview": "شَرَعَ لَكُم مِّنَ اَ۬لدِّينِ"
      },
      {
        "thumnId": 388,
        "thumnInHizb": 4,
        "startAyahId": 4277,
        "endAyahId": 4283,
        "surah": 42,
        "ayahNo": 18,
        "preview": "مَن كَانَ يُرِيدُ حَرْثَ"
      },
      {
        "thumnId": 389,
        "thumnInHizb": 5,
        "startAyahId": 4284,
        "endAyahId": 4297,
        "surah": 42,
        "ayahNo": 25,
        "preview": "وَلَوْ بَسَطَ اَ۬للَّهُ اُ۬لرِّزْقَ"
      },
      {
        "thumnId": 390,
        "thumnInHizb": 6,
        "startAyahId": 4298,
        "endAyahId": 4306,
        "surah": 42,
        "ayahNo": 39,
        "preview": "اِنَّمَا اَ۬لسَّبِيلُ عَلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 391,
        "thumnInHizb": 7,
        "startAyahId": 4307,
        "endAyahId": 4318,
        "surah": 42,
        "ayahNo": 48,
        "preview": "وَمَا كَانَ لِبَشَرٍ اَنْ"
      },
      {
        "thumnId": 392,
        "thumnInHizb": 8,
        "startAyahId": 4319,
        "endAyahId": 4331,
        "surah": 43,
        "ayahNo": 10,
        "preview": "وَالذِے نَزَّلَ مِنَ اَ۬لسَّمَآءِ"
      }
    ]
  },
  {
    "number": 50,
    "juz": 25,
    "startAyahId": 4332,
    "endAyahId": 4490,
    "ayahCount": 159,
    "startSurah": 43,
    "startAyahNo": 23,
    "endSurah": 45,
    "endAyahNo": 36,
    "startPage": 491,
    "endPage": 502,
    "surahs": [
      43,
      44,
      45
    ],
    "preview": "قُلَ اَوَلَوْ جِئْتُكُم بِأَهْد۪ىٰ مِمَّا وَجَدتُّمْ",
    "thumns": [
      {
        "thumnId": 393,
        "thumnInHizb": 1,
        "startAyahId": 4332,
        "endAyahId": 4350,
        "surah": 43,
        "ayahNo": 23,
        "preview": "قُلَ اَوَلَوْ جِئْتُكُم بِأَهْد۪ىٰ"
      },
      {
        "thumnId": 394,
        "thumnInHizb": 2,
        "startAyahId": 4351,
        "endAyahId": 4371,
        "surah": 43,
        "ayahNo": 42,
        "preview": "فَاسْتَمْسِكْ بِالذِےٓ أُوحِيَ إِلَيْكَۖ"
      },
      {
        "thumnId": 395,
        "thumnInHizb": 3,
        "startAyahId": 4372,
        "endAyahId": 4393,
        "surah": 43,
        "ayahNo": 63,
        "preview": "وَلَمَّا جَآءَ عِيس۪ىٰ بِالْبَيِّنَٰتِ"
      },
      {
        "thumnId": 396,
        "thumnInHizb": 4,
        "startAyahId": 4394,
        "endAyahId": 4421,
        "surah": 43,
        "ayahNo": 85,
        "preview": "وَتَبَٰرَكَ اَ۬لذِے لَهُۥ مُلْكُ"
      },
      {
        "thumnId": 397,
        "thumnInHizb": 5,
        "startAyahId": 4422,
        "endAyahId": 4445,
        "surah": 44,
        "ayahNo": 24,
        "preview": "كَمْ تَرَكُواْ مِن جَنَّٰتٖ"
      },
      {
        "thumnId": 398,
        "thumnInHizb": 6,
        "startAyahId": 4446,
        "endAyahId": 4466,
        "surah": 44,
        "ayahNo": 48,
        "preview": "إِنَّ اَ۬لْمُتَّقِينَ فِے مُقَامٍ"
      },
      {
        "thumnId": 399,
        "thumnInHizb": 7,
        "startAyahId": 4467,
        "endAyahId": 4477,
        "surah": 45,
        "ayahNo": 13,
        "preview": "قُل لِّلذِينَ ءَامَنُواْ يَغْفِرُواْ"
      },
      {
        "thumnId": 400,
        "thumnInHizb": 8,
        "startAyahId": 4478,
        "endAyahId": 4490,
        "surah": 45,
        "ayahNo": 24,
        "preview": "وَإِذَا تُتْل۪ىٰ عَلَيْهِمُۥٓ ءَايَٰتُنَا"
      }
    ]
  },
  {
    "number": 51,
    "juz": 26,
    "startAyahId": 4491,
    "endAyahId": 4580,
    "ayahCount": 90,
    "startSurah": 46,
    "startAyahNo": 1,
    "endSurah": 48,
    "endAyahNo": 17,
    "startPage": 502,
    "endPage": 513,
    "surahs": [
      46,
      47,
      48
    ],
    "preview": "ح۪مِٓۖ تَنزِيلُ اُ۬لْكِتَٰبِ مِنَ اَ۬للَّهِ اِ۬لْعَزِيزِ",
    "thumns": [
      {
        "thumnId": 401,
        "thumnInHizb": 1,
        "startAyahId": 4491,
        "endAyahId": 4503,
        "surah": 46,
        "ayahNo": 1,
        "preview": "ح۪مِٓۖ تَنزِيلُ اُ۬لْكِتَٰبِ مِنَ"
      },
      {
        "thumnId": 402,
        "thumnInHizb": 2,
        "startAyahId": 4504,
        "endAyahId": 4509,
        "surah": 46,
        "ayahNo": 14,
        "preview": "وَوَصَّيْنَا اَ۬لِانسَٰنَ بِوَٰلِدَيْهِ حُسْناًۖ"
      },
      {
        "thumnId": 403,
        "thumnInHizb": 3,
        "startAyahId": 4510,
        "endAyahId": 4521,
        "surah": 46,
        "ayahNo": 20,
        "preview": "وَاذْكُرَ اَخَا عَادٍ اِذَ"
      },
      {
        "thumnId": 404,
        "thumnInHizb": 4,
        "startAyahId": 4522,
        "endAyahId": 4534,
        "surah": 46,
        "ayahNo": 32,
        "preview": "اَوَلَمْ يَرَوَاْ اَنَّ اَ۬للَّهَ"
      },
      {
        "thumnId": 405,
        "thumnInHizb": 5,
        "startAyahId": 4535,
        "endAyahId": 4544,
        "surah": 47,
        "ayahNo": 11,
        "preview": "أَفَلَمْ يَسِيرُواْ فِے اِ۬لَارْضِ"
      },
      {
        "thumnId": 406,
        "thumnInHizb": 6,
        "startAyahId": 4545,
        "endAyahId": 4557,
        "surah": 47,
        "ayahNo": 21,
        "preview": "وَيَقُولُ اُ۬لذِينَ ءَامَنُواْ لَوْلَا"
      },
      {
        "thumnId": 407,
        "thumnInHizb": 7,
        "startAyahId": 4558,
        "endAyahId": 4570,
        "surah": 47,
        "ayahNo": 34,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ أَطِيعُواْ"
      },
      {
        "thumnId": 408,
        "thumnInHizb": 8,
        "startAyahId": 4571,
        "endAyahId": 4580,
        "surah": 48,
        "ayahNo": 8,
        "preview": "اِنَّآ أَرْسَلْنَٰكَ شَٰهِداٗ وَمُبَشِّراٗ"
      }
    ]
  },
  {
    "number": 52,
    "juz": 26,
    "startAyahId": 4581,
    "endAyahId": 4685,
    "ayahCount": 105,
    "startSurah": 48,
    "startAyahNo": 18,
    "endSurah": 51,
    "endAyahNo": 30,
    "startPage": 513,
    "endPage": 521,
    "surahs": [
      48,
      49,
      50,
      51
    ],
    "preview": "لَّقَدْ رَضِيَ اَ۬للَّهُ عَنِ اِ۬لْمُومِنِينَ إِذْ",
    "thumns": [
      {
        "thumnId": 409,
        "thumnInHizb": 1,
        "startAyahId": 4581,
        "endAyahId": 4588,
        "surah": 48,
        "ayahNo": 18,
        "preview": "لَّقَدْ رَضِيَ اَ۬للَّهُ عَنِ"
      },
      {
        "thumnId": 410,
        "thumnInHizb": 2,
        "startAyahId": 4589,
        "endAyahId": 4592,
        "surah": 48,
        "ayahNo": 26,
        "preview": "اِذْ جَعَلَ اَ۬لذِينَ كَفَرُواْ"
      },
      {
        "thumnId": 411,
        "thumnInHizb": 3,
        "startAyahId": 4593,
        "endAyahId": 4600,
        "surah": 49,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 412,
        "thumnInHizb": 4,
        "startAyahId": 4601,
        "endAyahId": 4605,
        "surah": 49,
        "ayahNo": 9,
        "preview": "وَإِن طَآئِفَتَٰنِ مِنَ اَ۬لْمُومِنِينَ"
      },
      {
        "thumnId": 413,
        "thumnInHizb": 5,
        "startAyahId": 4606,
        "endAyahId": 4618,
        "surah": 49,
        "ayahNo": 14,
        "preview": "قَالَتِ اِ۬لَاعْرَابُ ءَامَنَّا قُل"
      },
      {
        "thumnId": 414,
        "thumnInHizb": 6,
        "startAyahId": 4619,
        "endAyahId": 4636,
        "surah": 50,
        "ayahNo": 9,
        "preview": "وَنَزَّلْنَا مِنَ اَ۬لسَّمَآءِ مَآءٗ"
      },
      {
        "thumnId": 415,
        "thumnInHizb": 7,
        "startAyahId": 4637,
        "endAyahId": 4655,
        "surah": 50,
        "ayahNo": 27,
        "preview": "قَالَ قَرِينُهُۥ رَبَّنَا مَآ"
      },
      {
        "thumnId": 416,
        "thumnInHizb": 8,
        "startAyahId": 4656,
        "endAyahId": 4685,
        "surah": 51,
        "ayahNo": 1,
        "preview": "وَالذَّٰرِيَٰتِ ذَرْواٗ"
      }
    ]
  },
  {
    "number": 53,
    "juz": 27,
    "startAyahId": 4686,
    "endAyahId": 4878,
    "ayahCount": 193,
    "startSurah": 51,
    "startAyahNo": 31,
    "endSurah": 54,
    "endAyahNo": 55,
    "startPage": 522,
    "endPage": 531,
    "surahs": [
      51,
      52,
      53,
      54
    ],
    "preview": "قَالَ فَمَا خَطْبُكُمُۥٓ أَيُّهَا اَ۬لْمُرْسَلُونَۖ",
    "thumns": [
      {
        "thumnId": 417,
        "thumnInHizb": 1,
        "startAyahId": 4686,
        "endAyahId": 4710,
        "surah": 51,
        "ayahNo": 31,
        "preview": "قَالَ فَمَا خَطْبُكُمُۥٓ أَيُّهَا"
      },
      {
        "thumnId": 418,
        "thumnInHizb": 2,
        "startAyahId": 4711,
        "endAyahId": 4736,
        "surah": 51,
        "ayahNo": 56,
        "preview": "وَمَا خَلَقْتُ اُ۬لْجِنَّ وَالِانسَ"
      },
      {
        "thumnId": 419,
        "thumnInHizb": 3,
        "startAyahId": 4737,
        "endAyahId": 4756,
        "surah": 52,
        "ayahNo": 22,
        "preview": "وَيَطُوفُ عَلَيْهِمْ غِلْمَانٞ لَّهُمْ"
      },
      {
        "thumnId": 420,
        "thumnInHizb": 4,
        "startAyahId": 4757,
        "endAyahId": 4787,
        "surah": 52,
        "ayahNo": 42,
        "preview": "وَإِنْ يَّرَوْاْ كِسْفاٗ مِّنَ"
      },
      {
        "thumnId": 421,
        "thumnInHizb": 5,
        "startAyahId": 4788,
        "endAyahId": 4807,
        "surah": 53,
        "ayahNo": 26,
        "preview": "وَكَم مِّن مَّلَكٖ فِے"
      },
      {
        "thumnId": 422,
        "thumnInHizb": 6,
        "startAyahId": 4808,
        "endAyahId": 4832,
        "surah": 53,
        "ayahNo": 46,
        "preview": "وَأَنَّ عَلَيْهِ اِ۬لنَّشْأَةَ اَ۬لُاخْر۪ىٰۖ"
      },
      {
        "thumnId": 423,
        "thumnInHizb": 7,
        "startAyahId": 4833,
        "endAyahId": 4859,
        "surah": 54,
        "ayahNo": 10,
        "preview": "فَدَعَا رَبَّهُۥٓ أَنِّے مَغْلُوبٞ"
      },
      {
        "thumnId": 424,
        "thumnInHizb": 8,
        "startAyahId": 4860,
        "endAyahId": 4878,
        "surah": 54,
        "ayahNo": 37,
        "preview": "وَلَقَدْ رَٰوَدُوهُ عَن ضَيْفِهِۦ"
      }
    ]
  },
  {
    "number": 54,
    "juz": 27,
    "startAyahId": 4879,
    "endAyahId": 5082,
    "ayahCount": 204,
    "startSurah": 55,
    "startAyahNo": 1,
    "endSurah": 57,
    "endAyahNo": 28,
    "startPage": 531,
    "endPage": 541,
    "surahs": [
      55,
      56,
      57
    ],
    "preview": "اِ۬لرَّحْمَٰنُ عَلَّمَ اَ۬لْقُرْءَانَۖ",
    "thumns": [
      {
        "thumnId": 425,
        "thumnInHizb": 1,
        "startAyahId": 4879,
        "endAyahId": 4917,
        "surah": 55,
        "ayahNo": 1,
        "preview": "اِ۬لرَّحْمَٰنُ عَلَّمَ اَ۬لْقُرْءَانَۖ"
      },
      {
        "thumnId": 426,
        "thumnInHizb": 2,
        "startAyahId": 4918,
        "endAyahId": 4955,
        "surah": 55,
        "ayahNo": 40,
        "preview": "يُعْرَفُ اُ۬لْمُجْرِمُونَ بِسِيمٰ۪هُمْ فَيُوخَذُ"
      },
      {
        "thumnId": 427,
        "thumnInHizb": 3,
        "startAyahId": 4956,
        "endAyahId": 5006,
        "surah": 56,
        "ayahNo": 1,
        "preview": "إِذَا وَقَعَتِ اِ۬لْوَاقِعَةُ"
      },
      {
        "thumnId": 428,
        "thumnInHizb": 4,
        "startAyahId": 5007,
        "endAyahId": 5032,
        "surah": 56,
        "ayahNo": 52,
        "preview": "قُلِ اِنَّ اَ۬لَاوَّلِينَ وَالَاخِرِينَ"
      },
      {
        "thumnId": 429,
        "thumnInHizb": 5,
        "startAyahId": 5033,
        "endAyahId": 5060,
        "surah": 56,
        "ayahNo": 78,
        "preview": "فَلَآ أُقْسِمُ بِمَوَٰقِعِ اِ۬لنُّجُومِ"
      },
      {
        "thumnId": 430,
        "thumnInHizb": 6,
        "startAyahId": 5061,
        "endAyahId": 5068,
        "surah": 57,
        "ayahNo": 7,
        "preview": "ءَامِنُواْ بِاللَّهِ وَرَسُولِهِۦ وَأَنفِقُواْ"
      },
      {
        "thumnId": 431,
        "thumnInHizb": 7,
        "startAyahId": 5069,
        "endAyahId": 5074,
        "surah": 57,
        "ayahNo": 15,
        "preview": "أَلَمْ يَانِ لِلذِينَ ءَامَنُوٓاْ"
      },
      {
        "thumnId": 432,
        "thumnInHizb": 8,
        "startAyahId": 5075,
        "endAyahId": 5082,
        "surah": 57,
        "ayahNo": 21,
        "preview": "مَآ أَصَابَ مِن مُّصِيبَةٖ"
      }
    ]
  },
  {
    "number": 55,
    "juz": 28,
    "startAyahId": 5083,
    "endAyahId": 5154,
    "ayahCount": 72,
    "startSurah": 58,
    "startAyahNo": 1,
    "endSurah": 61,
    "endAyahNo": 14,
    "startPage": 542,
    "endPage": 552,
    "surahs": [
      58,
      59,
      60,
      61
    ],
    "preview": "قَدْ سَمِعَ اَ۬للَّهُ قَوْلَ اَ۬لتِے تُجَٰدِلُكَ",
    "thumns": [
      {
        "thumnId": 433,
        "thumnInHizb": 1,
        "startAyahId": 5083,
        "endAyahId": 5089,
        "surah": 58,
        "ayahNo": 1,
        "preview": "قَدْ سَمِعَ اَ۬للَّهُ قَوْلَ"
      },
      {
        "thumnId": 434,
        "thumnInHizb": 2,
        "startAyahId": 5090,
        "endAyahId": 5095,
        "surah": 58,
        "ayahNo": 8,
        "preview": "اَلَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 435,
        "thumnInHizb": 3,
        "startAyahId": 5096,
        "endAyahId": 5104,
        "surah": 58,
        "ayahNo": 14,
        "preview": "أَلَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 436,
        "thumnInHizb": 4,
        "startAyahId": 5105,
        "endAyahId": 5113,
        "surah": 59,
        "ayahNo": 2,
        "preview": "هُوَ اَ۬لذِےٓ أَخْرَجَ اَ۬لذِينَ"
      },
      {
        "thumnId": 437,
        "thumnInHizb": 5,
        "startAyahId": 5114,
        "endAyahId": 5127,
        "surah": 59,
        "ayahNo": 11,
        "preview": "اَلَمْ تَرَ إِلَى اَ۬لذِينَ"
      },
      {
        "thumnId": 438,
        "thumnInHizb": 6,
        "startAyahId": 5128,
        "endAyahId": 5133,
        "surah": 60,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 439,
        "thumnInHizb": 7,
        "startAyahId": 5134,
        "endAyahId": 5140,
        "surah": 60,
        "ayahNo": 7,
        "preview": "عَسَى اَ۬للَّهُ أَنْ يَّجْعَلَ"
      },
      {
        "thumnId": 440,
        "thumnInHizb": 8,
        "startAyahId": 5141,
        "endAyahId": 5154,
        "surah": 61,
        "ayahNo": 1,
        "preview": "سَبَّحَ لِلهِ مَا فِے"
      }
    ]
  },
  {
    "number": 56,
    "juz": 28,
    "startAyahId": 5155,
    "endAyahId": 5218,
    "ayahCount": 64,
    "startSurah": 62,
    "startAyahNo": 1,
    "endSurah": 66,
    "endAyahNo": 12,
    "startPage": 553,
    "endPage": 561,
    "surahs": [
      62,
      63,
      64,
      65,
      66
    ],
    "preview": "يُسَبِّحُ لِلهِ مَا فِے اِ۬لسَّمَٰوَٰتِ وَمَا",
    "thumns": [
      {
        "thumnId": 441,
        "thumnInHizb": 1,
        "startAyahId": 5155,
        "endAyahId": 5162,
        "surah": 62,
        "ayahNo": 1,
        "preview": "يُسَبِّحُ لِلهِ مَا فِے"
      },
      {
        "thumnId": 442,
        "thumnInHizb": 2,
        "startAyahId": 5163,
        "endAyahId": 5173,
        "surah": 62,
        "ayahNo": 9,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُوٓاْ إِذَا"
      },
      {
        "thumnId": 443,
        "thumnInHizb": 3,
        "startAyahId": 5174,
        "endAyahId": 5182,
        "surah": 63,
        "ayahNo": 9,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ لَا"
      },
      {
        "thumnId": 444,
        "thumnInHizb": 4,
        "startAyahId": 5183,
        "endAyahId": 5194,
        "surah": 64,
        "ayahNo": 7,
        "preview": "زَعَمَ اَ۬لذِينَ كَفَرُوٓاْ أَن"
      },
      {
        "thumnId": 445,
        "thumnInHizb": 5,
        "startAyahId": 5195,
        "endAyahId": 5199,
        "surah": 65,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا‏ اَ۬لنَّبِےٓءُ اِ۪ذَا طَلَّقْتُمُ"
      },
      {
        "thumnId": 446,
        "thumnInHizb": 6,
        "startAyahId": 5200,
        "endAyahId": 5206,
        "surah": 65,
        "ayahNo": 6,
        "preview": "اَسْكِنُوهُنَّ مِنْ حَيْثُ سَكَنتُم"
      },
      {
        "thumnId": 447,
        "thumnInHizb": 7,
        "startAyahId": 5207,
        "endAyahId": 5213,
        "surah": 66,
        "ayahNo": 1,
        "preview": "يَٰٓأَيُّهَا‏ اَ۬لنَّبِےٓءُ لِمَ تُحَرِّمُ"
      },
      {
        "thumnId": 448,
        "thumnInHizb": 8,
        "startAyahId": 5214,
        "endAyahId": 5218,
        "surah": 66,
        "ayahNo": 8,
        "preview": "يَٰٓأَيُّهَا اَ۬لذِينَ ءَامَنُواْ تُوبُوٓاْ"
      }
    ]
  },
  {
    "number": 57,
    "juz": 29,
    "startAyahId": 5219,
    "endAyahId": 5427,
    "ayahCount": 209,
    "startSurah": 67,
    "startAyahNo": 1,
    "endSurah": 71,
    "endAyahNo": 30,
    "startPage": 562,
    "endPage": 571,
    "surahs": [
      67,
      68,
      69,
      70,
      71
    ],
    "preview": "تَبَٰرَكَ اَ۬لذِے بِيَدِهِ اِ۬لْمُلْكُ وَهُوَ عَلَىٰ",
    "thumns": [
      {
        "thumnId": 449,
        "thumnInHizb": 1,
        "startAyahId": 5219,
        "endAyahId": 5237,
        "surah": 67,
        "ayahNo": 1,
        "preview": "تَبَٰرَكَ اَ۬لذِے بِيَدِهِ اِ۬لْمُلْكُ"
      },
      {
        "thumnId": 450,
        "thumnInHizb": 2,
        "startAyahId": 5238,
        "endAyahId": 5267,
        "surah": 67,
        "ayahNo": 20,
        "preview": "أَوَلَمْ يَرَوِاْ اِلَى اَ۬لطَّيْرِ"
      },
      {
        "thumnId": 451,
        "thumnInHizb": 3,
        "startAyahId": 5268,
        "endAyahId": 5296,
        "surah": 68,
        "ayahNo": 19,
        "preview": "فَطَافَ عَلَيْهَا طَآئِفٞ مِّن"
      },
      {
        "thumnId": 452,
        "thumnInHizb": 4,
        "startAyahId": 5297,
        "endAyahId": 5318,
        "surah": 68,
        "ayahNo": 48,
        "preview": "فَاصْبِرْ لِحُكْمِ رَبِّكَ وَلَا"
      },
      {
        "thumnId": 453,
        "thumnInHizb": 5,
        "startAyahId": 5319,
        "endAyahId": 5371,
        "surah": 69,
        "ayahNo": 18,
        "preview": "فَأَمَّا مَنُ ا۟وتِيَ كِتَٰبَهُۥ"
      },
      {
        "thumnId": 454,
        "thumnInHizb": 6,
        "startAyahId": 5372,
        "endAyahId": 5392,
        "surah": 70,
        "ayahNo": 19,
        "preview": "إِنَّ اَ۬لِانسَٰنَ خُلِقَ هَلُوعاً"
      },
      {
        "thumnId": 455,
        "thumnInHizb": 7,
        "startAyahId": 5393,
        "endAyahId": 5411,
        "surah": 70,
        "ayahNo": 40,
        "preview": "فَلَآ أُقْسِمُ بِرَبِّ اِ۬لْمَشَٰرِقِ"
      },
      {
        "thumnId": 456,
        "thumnInHizb": 8,
        "startAyahId": 5412,
        "endAyahId": 5427,
        "surah": 71,
        "ayahNo": 15,
        "preview": "اَلَمْ تَرَوْاْ كَيْفَ خَلَقَ"
      }
    ]
  },
  {
    "number": 58,
    "juz": 29,
    "startAyahId": 5428,
    "endAyahId": 5648,
    "ayahCount": 221,
    "startSurah": 72,
    "startAyahNo": 1,
    "endSurah": 77,
    "endAyahNo": 50,
    "startPage": 572,
    "endPage": 581,
    "surahs": [
      72,
      73,
      74,
      75,
      76,
      77
    ],
    "preview": "قُلُ ا۟وحِيَ إِلَيَّ أَنَّهُ اُ۪سْتَمَعَ نَفَرٞ",
    "thumns": [
      {
        "thumnId": 457,
        "thumnInHizb": 1,
        "startAyahId": 5428,
        "endAyahId": 5449,
        "surah": 72,
        "ayahNo": 1,
        "preview": "قُلُ ا۟وحِيَ إِلَيَّ أَنَّهُ"
      },
      {
        "thumnId": 458,
        "thumnInHizb": 2,
        "startAyahId": 5450,
        "endAyahId": 5472,
        "surah": 72,
        "ayahNo": 23,
        "preview": "اِلَّا بَلَٰغاٗ مِّنَ اَ۬للَّهِ"
      },
      {
        "thumnId": 459,
        "thumnInHizb": 3,
        "startAyahId": 5473,
        "endAyahId": 5503,
        "surah": 73,
        "ayahNo": 18,
        "preview": "اِنَّ رَبَّكَ يَعْلَمُ أَنَّكَ"
      },
      {
        "thumnId": 460,
        "thumnInHizb": 4,
        "startAyahId": 5504,
        "endAyahId": 5528,
        "surah": 74,
        "ayahNo": 31,
        "preview": "وَمَا جَعَلْنَآ أَصْحَٰبَ اَ۬لنّ۪ارِ"
      },
      {
        "thumnId": 461,
        "thumnInHizb": 5,
        "startAyahId": 5529,
        "endAyahId": 5567,
        "surah": 75,
        "ayahNo": 1,
        "preview": "لَآ أُقْسِمُ بِيَوْمِ اِ۬لْقِيَٰمَةِ"
      },
      {
        "thumnId": 462,
        "thumnInHizb": 6,
        "startAyahId": 5568,
        "endAyahId": 5585,
        "surah": 76,
        "ayahNo": 1,
        "preview": "هَلَ اَت۪ىٰ عَلَى اَ۬لِانسَٰنِ"
      },
      {
        "thumnId": 463,
        "thumnInHizb": 7,
        "startAyahId": 5586,
        "endAyahId": 5613,
        "surah": 76,
        "ayahNo": 19,
        "preview": "وَيَطُوفُ عَلَيْهِمْ وِلْدَٰنٞ مُّخَلَّدُونَ"
      },
      {
        "thumnId": 464,
        "thumnInHizb": 8,
        "startAyahId": 5614,
        "endAyahId": 5648,
        "surah": 77,
        "ayahNo": 16,
        "preview": "أَلَمْ نُهْلِكِ اِ۬لَاوَّلِينَۖ"
      }
    ]
  },
  {
    "number": 59,
    "juz": 30,
    "startAyahId": 5649,
    "endAyahId": 5923,
    "ayahCount": 275,
    "startSurah": 78,
    "startAyahNo": 1,
    "endSurah": 86,
    "endAyahNo": 17,
    "startPage": 582,
    "endPage": 591,
    "surahs": [
      78,
      79,
      80,
      81,
      82,
      83,
      84,
      85,
      86
    ],
    "preview": "عَمَّۖ يَتَسَآءَلُونَ",
    "thumns": [
      {
        "thumnId": 465,
        "thumnInHizb": 1,
        "startAyahId": 5649,
        "endAyahId": 5688,
        "surah": 78,
        "ayahNo": 1,
        "preview": "عَمَّۖ يَتَسَآءَلُونَ"
      },
      {
        "thumnId": 466,
        "thumnInHizb": 2,
        "startAyahId": 5689,
        "endAyahId": 5728,
        "surah": 79,
        "ayahNo": 1,
        "preview": "وَالنَّٰزِعَٰتِ غَرْقاٗ"
      },
      {
        "thumnId": 467,
        "thumnInHizb": 3,
        "startAyahId": 5729,
        "endAyahId": 5765,
        "surah": 79,
        "ayahNo": 41,
        "preview": "يَسْـَٔلُونَكَ عَنِ اِ۬لسَّاعَةِ أَيَّانَ"
      },
      {
        "thumnId": 468,
        "thumnInHizb": 4,
        "startAyahId": 5766,
        "endAyahId": 5804,
        "surah": 80,
        "ayahNo": 33,
        "preview": "فَإِذَا جَآءَتِ اِ۬لصَّآخَّةُ"
      },
      {
        "thumnId": 469,
        "thumnInHizb": 5,
        "startAyahId": 5805,
        "endAyahId": 5836,
        "surah": 82,
        "ayahNo": 1,
        "preview": "إِذَا اَ۬لسَّمَآءُ اُ۪نفَطَرَتْ"
      },
      {
        "thumnId": 470,
        "thumnInHizb": 6,
        "startAyahId": 5837,
        "endAyahId": 5874,
        "surah": 83,
        "ayahNo": 14,
        "preview": "كَلَّا بَل رَّانَ عَلَىٰ"
      },
      {
        "thumnId": 471,
        "thumnInHizb": 7,
        "startAyahId": 5875,
        "endAyahId": 5895,
        "surah": 84,
        "ayahNo": 16,
        "preview": "فَلَآ أُقْسِمُ بِالشَّفَقِ"
      },
      {
        "thumnId": 472,
        "thumnInHizb": 8,
        "startAyahId": 5896,
        "endAyahId": 5923,
        "surah": 85,
        "ayahNo": 12,
        "preview": "إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌۖ"
      }
    ]
  },
  {
    "number": 60,
    "juz": 30,
    "startAyahId": 5924,
    "endAyahId": 6214,
    "ayahCount": 291,
    "startSurah": 87,
    "startAyahNo": 1,
    "endSurah": 114,
    "endAyahNo": 6,
    "startPage": 591,
    "endPage": 604,
    "surahs": [
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100,
      101,
      102,
      103,
      104,
      105,
      106,
      107,
      108,
      109,
      110,
      111,
      112,
      113,
      114
    ],
    "preview": "سَبِّحِ اِ۪سْمَ رَبِّكَ اَ۬لَاعْلَي",
    "thumns": [
      {
        "thumnId": 473,
        "thumnInHizb": 1,
        "startAyahId": 5924,
        "endAyahId": 5958,
        "surah": 87,
        "ayahNo": 1,
        "preview": "سَبِّحِ اِ۪سْمَ رَبِّكَ اَ۬لَاعْلَي"
      },
      {
        "thumnId": 474,
        "thumnInHizb": 2,
        "startAyahId": 5959,
        "endAyahId": 6000,
        "surah": 88,
        "ayahNo": 17,
        "preview": "اَفَلَا يَنظُرُونَ إِلَى اَ۬لِابِلِ"
      },
      {
        "thumnId": 475,
        "thumnInHizb": 3,
        "startAyahId": 6001,
        "endAyahId": 6035,
        "surah": 90,
        "ayahNo": 1,
        "preview": "لَآ أُقْسِمُ بِهَٰذَا اَ۬لْبَلَدِ"
      },
      {
        "thumnId": 476,
        "thumnInHizb": 4,
        "startAyahId": 6036,
        "endAyahId": 6067,
        "surah": 92,
        "ayahNo": 1,
        "preview": "وَاليْلِ إِذَا يَغْش۪ىٰ"
      },
      {
        "thumnId": 477,
        "thumnInHizb": 5,
        "startAyahId": 6068,
        "endAyahId": 6103,
        "surah": 94,
        "ayahNo": 1,
        "preview": "اَلَمْ نَشْرَحْ لَكَ صَدْرَكَ"
      },
      {
        "thumnId": 478,
        "thumnInHizb": 6,
        "startAyahId": 6104,
        "endAyahId": 6133,
        "surah": 97,
        "ayahNo": 1,
        "preview": "اِنَّآ أَنزَلْنَٰهُ فِے لَيْلَةِ"
      },
      {
        "thumnId": 479,
        "thumnInHizb": 7,
        "startAyahId": 6134,
        "endAyahId": 6166,
        "surah": 100,
        "ayahNo": 9,
        "preview": "اَفَلَا يَعْلَمُ إِذَا بُعْثِرَ"
      },
      {
        "thumnId": 480,
        "thumnInHizb": 8,
        "startAyahId": 6167,
        "endAyahId": 6214,
        "surah": 105,
        "ayahNo": 1,
        "preview": "اَلَمْ تَرَ كَيْفَ فَعَلَ"
      }
    ]
  }
];
