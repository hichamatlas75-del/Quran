import { useState, useEffect, useCallback, useMemo } from 'react';
import type { BookmarkItem, DailyChallengeState, ReaderSettings, WarshAyah } from '../types/quran';

const CHALLENGE_KEY = 'mushaf_warsh_challenge_v1';
const BOOKMARKS_KEY = 'mushaf_warsh_bookmarks_v1';
const LAST_READ_KEY = 'mushaf_warsh_last_read_v1';
const SETTINGS_KEY = 'mushaf_warsh_settings_v1';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dateKey: string, delta: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + delta);
  return getLocalDateKey(dt);
}

function computeStreak(activeDays: string[], todayKey: string): number {
  if (activeDays.length === 0) return 0;
  const daySet = new Set(activeDays);
  let cursor = daySet.has(todayKey) ? todayKey : addDays(todayKey, -1);
  if (!daySet.has(cursor)) return 0;
  let streak = 0;
  while (daySet.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/privacy storage errors gracefully
  }
}

const DEFAULT_CHALLENGE: DailyChallengeState = {
  completedHizbs: {},
  activeDays: [],
  khatmasCompleted: 0,
  startedAt: getLocalDateKey()
};

const DEFAULT_SETTINGS: ReaderSettings = {
  fontSizeRem: 1.85,
  readingMode: 'mushaf',
  showThumnMarkers: true,
  autoScrollAudio: true
};

export interface LastReadPosition {
  hizb: number;
  ayahId?: number;
  surah?: number;
  ayahNo?: number;
  preview?: string;
  savedAt?: string;
}

export function useDailyChallenge() {
  const [challenge, setChallenge] = useState<DailyChallengeState>(() =>
    readJson(CHALLENGE_KEY, DEFAULT_CHALLENGE)
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => readJson(BOOKMARKS_KEY, []));
  const [lastRead, setLastRead] = useState<LastReadPosition>(() =>
    readJson(LAST_READ_KEY, { hizb: 1 })
  );
  const [settings, setSettings] = useState<ReaderSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...readJson<Partial<ReaderSettings>>(SETTINGS_KEY, DEFAULT_SETTINGS)
  }));

  useEffect(() => {
    writeJson(CHALLENGE_KEY, challenge);
  }, [challenge]);

  useEffect(() => {
    writeJson(BOOKMARKS_KEY, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    writeJson(LAST_READ_KEY, lastRead);
  }, [lastRead]);

  useEffect(() => {
    writeJson(SETTINGS_KEY, settings);
  }, [settings]);

  const todayKey = getLocalDateKey();

  const toggleHizbComplete = useCallback(
    (hizbNumber: number) => {
      const today = getLocalDateKey();
      setChallenge((prev) => {
        const nextMap = { ...prev.completedHizbs };
        if (nextMap[hizbNumber]) {
          delete nextMap[hizbNumber];
        } else {
          nextMap[hizbNumber] = {
            hizb: hizbNumber,
            date: today,
            completedAt: new Date().toISOString()
          };
        }
        // Rebuild activeDays from completed logs + preserve prior streak history
        const logDates = new Set<string>(prev.activeDays);
        if (nextMap[hizbNumber]) {
          logDates.add(today);
        } else {
          const anyToday = Object.values(nextMap).some((l) => l.date === today);
          if (!anyToday) logDates.delete(today);
        }
        return {
          ...prev,
          completedHizbs: nextMap,
          activeDays: Array.from(logDates).sort()
        };
      });
    },
    []
  );

  const startNewKhatma = useCallback(() => {
    setChallenge((prev) => {
      const isComplete = Object.keys(prev.completedHizbs).length === 60;
      return {
        completedHizbs: {},
        activeDays: prev.activeDays,
        khatmasCompleted: prev.khatmasCompleted + (isComplete ? 1 : 0),
        startedAt: getLocalDateKey()
      };
    });
  }, []);

  const toggleBookmark = useCallback((ayah: WarshAyah) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.ayahId === ayah.id);
      if (exists) {
        return prev.filter((b) => b.ayahId !== ayah.id);
      }
      const next: BookmarkItem = {
        ayahId: ayah.id,
        hizb: ayah.h,
        surah: ayah.s,
        ayahNo: ayah.a,
        preview: ayah.txt.split(' ').slice(0, 7).join(' '),
        savedAt: new Date().toISOString()
      };
      return [next, ...prev].slice(0, 30);
    });
  }, []);

  const saveResumeAyah = useCallback((ayah: WarshAyah) => {
    const preview = ayah.txt.split(' ').slice(0, 7).join(' ');
    const nowIso = new Date().toISOString();
    setLastRead({
      hizb: ayah.h,
      ayahId: ayah.id,
      surah: ayah.s,
      ayahNo: ayah.a,
      preview,
      savedAt: nowIso
    });
    // Also ensure it appears at the top of bookmarks for easy lookup
    setBookmarks((prev) => {
      const filtered = prev.filter((b) => b.ayahId !== ayah.id);
      const next: BookmarkItem = {
        ayahId: ayah.id,
        hizb: ayah.h,
        surah: ayah.s,
        ayahNo: ayah.a,
        preview,
        savedAt: nowIso
      };
      return [next, ...filtered].slice(0, 30);
    });
  }, []);

  const saveLastRead = useCallback((hizb: number, ayahId?: number) => {
    setLastRead((prev) => (ayahId ? { ...prev, hizb, ayahId } : { ...prev, hizb }));
  }, []);

  const updateSettings = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const stats = useMemo(() => {
    const completedNumbers = Object.keys(challenge.completedHizbs)
      .map(Number)
      .sort((a, b) => a - b);
    const completedCount = completedNumbers.length;
    const remainingCount = Math.max(0, 60 - completedCount);
    const percent = Math.round((completedCount / 60) * 100);
    const todayCompleted = Object.values(challenge.completedHizbs)
      .filter((log) => log.date === todayKey)
      .map((log) => log.hizb)
      .sort((a, b) => a - b);
    const isTodayDone = todayCompleted.length > 0;
    const streak = computeStreak(challenge.activeDays, todayKey);

    let suggestedHizb = 1;
    for (let h = 1; h <= 60; h++) {
      if (!challenge.completedHizbs[h]) {
        suggestedHizb = h;
        break;
      }
    }

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + Math.max(0, remainingCount - (isTodayDone ? 0 : 1)));
    const estimatedFinishAr = new Intl.DateTimeFormat('ar-MA-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(targetDate);

    return {
      completedCount,
      remainingCount,
      percent,
      todayCompleted,
      isTodayDone,
      streak,
      suggestedHizb,
      estimatedFinishAr,
      khatmasCompleted: challenge.khatmasCompleted
    };
  }, [challenge, todayKey]);

  const bookmarkSet = useMemo(() => new Set(bookmarks.map((b) => b.ayahId)), [bookmarks]);

  return {
    challenge,
    stats,
    bookmarks,
    bookmarkSet,
    lastRead,
    settings,
    toggleHizbComplete,
    startNewKhatma,
    toggleBookmark,
    saveResumeAyah,
    saveLastRead,
    updateSettings
  };
}
