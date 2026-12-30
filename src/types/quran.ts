export interface WarshAyah {
  id: number;       // 1..6214 (Warsh global ayah index)
  s: number;        // Surah number 1..114
  a: number;        // Warsh ayah number within surah
  p: number;        // Page 1..604
  j: number;        // Juz 1..30
  h: number;        // Hizb 1..60
  r: number;        // Rub al-Hizb 1..240
  t: number;        // Thumn al-Hizb 1..480
  ti: number;       // Thumn index inside Hizb 1..8
  txt: string;      // Authentic KFGQPC Warsh text
  plain: string;    // Diacritic-stripped Arabic text for search
  hs: number;       // Equivalent Hafs Surah for EveryAyah audio mapping
  ha: number;       // Equivalent Hafs Ayah for EveryAyah audio mapping
  sj?: 1;           // Sajda marker (14 authentic Warsh/Maliki sajdas)
  ms?: 1;           // Contains inline ۞ marker
}

export interface WarshReciter {
  id: string;
  nameAr: string;
  originAr: string;
  styleAr: string;
  riwayah: 'warsh' | 'hafs';
  timingReadId: number; // Official MP3Quran ayat_timing read ID (millisecond precision)
  baseUrl: string;
  featured?: boolean;
}

export type AppTab = 'reader' | 'hizbs' | 'surahs' | 'challenge';

export type ReadingMode = 'mushaf' | 'verses';

export interface BookmarkItem {
  ayahId: number;
  hizb: number;
  surah: number;
  ayahNo: number;
  preview: string;
  savedAt: string;
}

export interface DailyChallengeLog {
  hizb: number;
  date: string; // YYYY-MM-DD (local calendar date)
  completedAt: string; // ISO timestamp
}

export interface DailyChallengeState {
  completedHizbs: Record<number, DailyChallengeLog>; // 1..60 -> completion log
  activeDays: string[]; // Sorted unique YYYY-MM-DD dates with at least one hizb completed
  khatmasCompleted: number;
  startedAt: string;
}

export interface SavedReadingPosition {
  hizb: number;
  ayahId?: number;
  surah?: number;
  ayahNo?: number;
  preview?: string;
  savedAt?: string;
}

export interface ReaderSettings {
  fontSizeRem: number; // 1.45 .. 2.75
  readingMode: ReadingMode;
  showThumnMarkers: boolean;
  autoScrollAudio: boolean;
}
