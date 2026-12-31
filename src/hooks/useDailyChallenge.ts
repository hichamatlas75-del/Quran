import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe
} from 'firebase/firestore';
import {
  auth,
  db,
  logFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutGoogle
} from '../firebase';
import type {
  BookmarkItem,
  DailyChallengeState,
  ReaderSettings,
  SyncStatus,
  WarshAyah
} from '../types/quran';
import { useNetworkStatus } from './useNetworkStatus';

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

const GUEST_RIBBONS_STORAGE_KEY = 'mushaf_ribbons_guest_v1';

interface GuestRibbons {
  regular: LastReadPosition;
  challenge: LastReadPosition | null;
}

function loadGuestRibbons(): GuestRibbons {
  try {
    const raw = localStorage.getItem(GUEST_RIBBONS_STORAGE_KEY);
    if (!raw) return { regular: { hizb: 1 }, challenge: null };
    const parsed = JSON.parse(raw) as Partial<GuestRibbons>;
    return {
      regular: parsed.regular && typeof parsed.regular.hizb === 'number' ? parsed.regular : { hizb: 1 },
      challenge:
        parsed.challenge && typeof parsed.challenge.hizb === 'number' && parsed.challenge.ayahId
          ? parsed.challenge
          : null
    };
  } catch {
    return { regular: { hizb: 1 }, challenge: null };
  }
}

function saveGuestRibbons(regular: LastReadPosition, challenge: LastReadPosition | null) {
  try {
    localStorage.setItem(GUEST_RIBBONS_STORAGE_KEY, JSON.stringify({ regular, challenge }));
  } catch {
    // Ignore storage errors
  }
}

interface ReadingStateDoc {
  ownerId: string;
  completedHizbs: Record<string, { hizb: number; date: string; completedAt: string }>;
  activeDays: string[];
  khatmasCompleted: number;
  startedAt: string;
  lastRead: LastReadPosition;
  challengeLastRead?: LastReadPosition;
  settings: ReaderSettings;
  reciterId: string;
  updatedAt: string;
}

function sanitizeCompletedHizbsForWrite(
  map: Record<number, { hizb: number; date: string; completedAt: string }>
): Record<string, { hizb: number; date: string; completedAt: string }> {
  const out: Record<string, { hizb: number; date: string; completedAt: string }> = {};
  for (const [k, v] of Object.entries(map)) {
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 60 && v) {
      out[String(num)] = {
        hizb: num,
        date: String(v.date).slice(0, 16),
        completedAt: String(v.completedAt).slice(0, 40)
      };
    }
  }
  return out;
}

function sanitizeLastRead(lr: LastReadPosition): LastReadPosition {
  const hizb = Math.max(1, Math.min(60, Math.round(lr.hizb || 1)));
  const clean: LastReadPosition = { hizb };
  if (lr.ayahId && Number.isInteger(lr.ayahId) && lr.ayahId >= 1 && lr.ayahId <= 6214) {
    clean.ayahId = lr.ayahId;
  }
  if (lr.surah && Number.isInteger(lr.surah) && lr.surah >= 1 && lr.surah <= 114) {
    clean.surah = lr.surah;
  }
  if (lr.ayahNo && Number.isInteger(lr.ayahNo) && lr.ayahNo >= 1 && lr.ayahNo <= 285) {
    clean.ayahNo = lr.ayahNo;
  }
  if (typeof lr.preview === 'string' && lr.preview.length > 0) {
    clean.preview = lr.preview.slice(0, 190);
  }
  if (typeof lr.savedAt === 'string' && lr.savedAt.length > 0) {
    clean.savedAt = lr.savedAt.slice(0, 40);
  }
  return clean;
}

export function useDailyChallenge() {
  const isOnline = useNetworkStatus();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authNotice, setAuthNotice] = useState<{
    message: string;
    standaloneUrl?: string;
  } | null>(null);

  // Offline-first Firestore metadata flags
  const [statePending, setStatePending] = useState(false);
  const [bookmarksPending, setBookmarksPending] = useState(false);
  const [hasSyncError, setHasSyncError] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);

  const initialRibbons = useMemo(() => loadGuestRibbons(), []);

  const [challenge, setChallenge] = useState<DailyChallengeState>(DEFAULT_CHALLENGE);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [lastRead, setLastRead] = useState<LastReadPosition>(initialRibbons.regular);
  const [challengeLastRead, setChallengeLastRead] = useState<LastReadPosition | null>(
    initialRibbons.challenge
  );
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_SETTINGS);
  const [syncedReciterId, setSyncedReciterId] = useState<string>('omar-qazabri');

  const challengeRef = useRef(challenge);
  const lastReadRef = useRef(lastRead);
  const challengeLastReadRef = useRef(challengeLastRead);
  const settingsRef = useRef(settings);
  const reciterIdRef = useRef(syncedReciterId);
  const bookmarksRef = useRef(bookmarks);

  challengeRef.current = challenge;
  lastReadRef.current = lastRead;
  challengeLastReadRef.current = challengeLastRead;
  settingsRef.current = settings;
  reciterIdRef.current = syncedReciterId;
  bookmarksRef.current = bookmarks;

  const persistReadingState = useCallback(
    (
      uid: string,
      nextChallenge: DailyChallengeState,
      nextLastRead: LastReadPosition,
      nextSettings: ReaderSettings,
      nextReciterId: string,
      nextChallengeLastRead: LastReadPosition | null = challengeLastReadRef.current
    ) => {
      const path = `readingState/${uid}`;
      setHasSyncError(false);
      const payload: ReadingStateDoc = {
        ownerId: uid,
        completedHizbs: sanitizeCompletedHizbsForWrite(nextChallenge.completedHizbs),
        activeDays: nextChallenge.activeDays.slice(-3660),
        khatmasCompleted: Math.max(0, Math.min(1000, Math.round(nextChallenge.khatmasCompleted))),
        startedAt: (nextChallenge.startedAt || getLocalDateKey()).slice(0, 16),
        lastRead: sanitizeLastRead(nextLastRead),
        settings: {
          fontSizeRem: Math.max(1.2, Math.min(3.0, Number(nextSettings.fontSizeRem) || 1.85)),
          readingMode: nextSettings.readingMode === 'verses' ? 'verses' : 'mushaf',
          showThumnMarkers: Boolean(nextSettings.showThumnMarkers),
          autoScrollAudio: Boolean(nextSettings.autoScrollAudio)
        },
        reciterId: String(nextReciterId || 'omar-qazabri').slice(0, 64),
        updatedAt: new Date().toISOString()
      };

      if (nextChallengeLastRead && nextChallengeLastRead.ayahId) {
        payload.challengeLastRead = sanitizeLastRead(nextChallengeLastRead);
      }

      // Write immediately to Firestore IndexedDB queue; resolves once server confirms on reconnect
      setDoc(doc(db, 'readingState', uid), payload).catch((err) => {
        setHasSyncError(true);
        logFirestoreError(err, OperationType.WRITE, path);
      });
    },
    []
  );

  // Subscribe to Auth & offline-persistent real-time Firestore listeners (with metadata changes!)
  useEffect(() => {
    let unsubState: Unsubscribe | null = null;
    let unsubBookmarks: Unsubscribe | null = null;

    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      unsubState?.();
      unsubBookmarks?.();
      unsubState = null;
      unsubBookmarks = null;

      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setStatePending(false);
        setBookmarksPending(false);
        setHasSyncError(false);
        setInitialLoaded(false);
        setChallenge(DEFAULT_CHALLENGE);
        setBookmarks([]);
        const guest = loadGuestRibbons();
        setLastRead(guest.regular);
        setChallengeLastRead(guest.challenge);
        setSettings(DEFAULT_SETTINGS);
        return;
      }

      setAuthNotice(null);
      setHasSyncError(false);

      // 1. Real-time + Offline IndexedDB listener on readingState/{uid}
      const stateRef = doc(db, 'readingState', nextUser.uid);
      unsubState = onSnapshot(
        stateRef,
        { includeMetadataChanges: true },
        (snap) => {
          setInitialLoaded(true);
          setStatePending(snap.metadata.hasPendingWrites);
          setHasSyncError(false);

          if (snap.exists()) {
            const data = snap.data() as Partial<ReadingStateDoc>;
            const rawCompleted = data.completedHizbs ?? {};
            const numericCompleted: Record<number, { hizb: number; date: string; completedAt: string }> = {};
            for (const [k, v] of Object.entries(rawCompleted)) {
              const num = Number(k);
              if (Number.isInteger(num) && num >= 1 && num <= 60 && v) {
                numericCompleted[num] = {
                  hizb: num,
                  date: v.date,
                  completedAt: v.completedAt
                };
              }
            }
            setChallenge({
              completedHizbs: numericCompleted,
              activeDays: Array.isArray(data.activeDays) ? data.activeDays : [],
              khatmasCompleted: typeof data.khatmasCompleted === 'number' ? data.khatmasCompleted : 0,
              startedAt: typeof data.startedAt === 'string' ? data.startedAt : getLocalDateKey()
            });
            if (data.lastRead && typeof data.lastRead.hizb === 'number') {
              setLastRead(data.lastRead);
            }
            if (data.challengeLastRead && typeof data.challengeLastRead.hizb === 'number' && data.challengeLastRead.ayahId) {
              setChallengeLastRead(data.challengeLastRead);
            } else {
              setChallengeLastRead(null);
            }
            if (data.settings) {
              setSettings({
                ...DEFAULT_SETTINGS,
                ...data.settings
              });
            }
            if (typeof data.reciterId === 'string' && data.reciterId.length > 0) {
              setSyncedReciterId(data.reciterId);
            }
          } else if (!snap.metadata.fromCache) {
            // IMPORTANT OFFLINE GUARD: Only initialize a blank doc when server confirms it truly does not exist!
            persistReadingState(
              nextUser.uid,
              challengeRef.current,
              lastReadRef.current,
              settingsRef.current,
              reciterIdRef.current,
              challengeLastReadRef.current
            );
          }
        },
        (err) => {
          setHasSyncError(true);
          logFirestoreError(err, OperationType.GET, `readingState/${nextUser.uid}`);
        }
      );

      // 2. Real-time + Offline IndexedDB listener on bookmarks filtered by ownerId == uid
      const bmQuery = query(
        collection(db, 'bookmarks'),
        where('ownerId', '==', nextUser.uid)
      );
      unsubBookmarks = onSnapshot(
        bmQuery,
        { includeMetadataChanges: true },
        (snap) => {
          setBookmarksPending(snap.metadata.hasPendingWrites);
          const items: BookmarkItem[] = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                ayahId: Number(data.ayahId),
                hizb: Number(data.hizb),
                surah: Number(data.surah),
                ayahNo: Number(data.ayahNo),
                preview: String(data.preview ?? ''),
                savedAt: String(data.savedAt ?? '')
              };
            })
            .sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
          setBookmarks(items);
        },
        (err) => {
          setHasSyncError(true);
          logFirestoreError(err, OperationType.LIST, 'bookmarks');
        }
      );
    });

    return () => {
      unsubAuth();
      unsubState?.();
      unsubBookmarks?.();
    };
  }, [persistReadingState]);

  const ensureSignedIn = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    if (!navigator.onLine) {
      setAuthNotice({
        message: 'أنت غير متصل بالإنترنت حالياً. يلزم الاتصال مرة واحدة لتسجيل الدخول بحساب Google ثم يعمل التطبيق والمزامنة تلقائياً حتى بدون إنترنت.'
      });
      return null;
    }
    const result = await signInWithGoogle();
    if (result.user) {
      setAuthNotice(null);
      return result.user;
    }
    if (result.errorMessage) {
      setAuthNotice({
        message: result.errorMessage,
        standaloneUrl: result.needsExternalBrowser ? result.standaloneUrl : undefined
      });
    }
    return null;
  }, []);

  const handleSignIn = useCallback(async () => {
    await ensureSignedIn();
  }, [ensureSignedIn]);

  const handleSignOut = useCallback(async () => {
    await signOutGoogle();
    setAuthNotice(null);
  }, []);

  const toggleHizbComplete = useCallback(
    async (hizbNumber: number) => {
      const activeUser = await ensureSignedIn();
      if (!activeUser) return;

      const today = getLocalDateKey();
      const prev = challengeRef.current;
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
      const logDates = new Set<string>(prev.activeDays);
      if (nextMap[hizbNumber]) {
        logDates.add(today);
      } else {
        const anyToday = Object.values(nextMap).some((l) => l.date === today);
        if (!anyToday) logDates.delete(today);
      }
      const nextChallenge: DailyChallengeState = {
        ...prev,
        completedHizbs: nextMap,
        activeDays: Array.from(logDates).sort()
      };
      setChallenge(nextChallenge);
      persistReadingState(
        activeUser.uid,
        nextChallenge,
        lastReadRef.current,
        settingsRef.current,
        reciterIdRef.current
      );
    },
    [ensureSignedIn, persistReadingState]
  );

  const startNewKhatma = useCallback(async () => {
    const activeUser = await ensureSignedIn();
    if (!activeUser) return;
    const prev = challengeRef.current;
    const isComplete = Object.keys(prev.completedHizbs).length === 60;
    const nextChallenge: DailyChallengeState = {
      completedHizbs: {},
      activeDays: prev.activeDays,
      khatmasCompleted: prev.khatmasCompleted + (isComplete ? 1 : 0),
      startedAt: getLocalDateKey()
    };
    setChallenge(nextChallenge);
    setChallengeLastRead(null);
    saveGuestRibbons(lastReadRef.current, null);
    persistReadingState(
      activeUser.uid,
      nextChallenge,
      lastReadRef.current,
      settingsRef.current,
      reciterIdRef.current,
      null
    );
  }, [ensureSignedIn, persistReadingState]);

  const toggleBookmark = useCallback(
    async (ayah: WarshAyah) => {
      const activeUser = await ensureSignedIn();
      if (!activeUser) return;

      const docId = `${activeUser.uid}_${ayah.id}`;
      const path = `bookmarks/${docId}`;
      const exists = bookmarksRef.current.some((b) => b.ayahId === ayah.id);

      setHasSyncError(false);
      if (exists) {
        deleteDoc(doc(db, 'bookmarks', docId)).catch((err) => {
          setHasSyncError(true);
          logFirestoreError(err, OperationType.DELETE, path);
        });
      } else {
        setDoc(doc(db, 'bookmarks', docId), {
          ownerId: activeUser.uid,
          ayahId: ayah.id,
          hizb: ayah.h,
          surah: ayah.s,
          ayahNo: ayah.a,
          preview: ayah.txt.split(' ').slice(0, 7).join(' ').slice(0, 190),
          savedAt: new Date().toISOString()
        }).catch((err) => {
          setHasSyncError(true);
          logFirestoreError(err, OperationType.WRITE, path);
        });
      }
    },
    [ensureSignedIn]
  );

  // Single-ribbon bookmark #1: Regular / free reading (always replaces previous regular position, never touches Challenge or Favorites!)
  const saveRegularResumeAyah = useCallback(
    (ayah: WarshAyah) => {
      const preview = ayah.txt.split(' ').slice(0, 7).join(' ').slice(0, 190);
      const nowIso = new Date().toISOString();
      const nextLastRead: LastReadPosition = {
        hizb: ayah.h,
        ayahId: ayah.id,
        surah: ayah.s,
        ayahNo: ayah.a,
        preview,
        savedAt: nowIso
      };
      setLastRead(nextLastRead);
      saveGuestRibbons(nextLastRead, challengeLastReadRef.current);

      const uid = auth.currentUser?.uid;
      if (uid) {
        persistReadingState(
          uid,
          challengeRef.current,
          nextLastRead,
          settingsRef.current,
          reciterIdRef.current,
          challengeLastReadRef.current
        );
      }
    },
    [persistReadingState]
  );

  // Single-ribbon bookmark #2: 60-Hizb Challenge reading (always replaces previous challenge position, never touches Regular Reading or Favorites!)
  const saveChallengeResumeAyah = useCallback(
    (ayah: WarshAyah) => {
      const preview = ayah.txt.split(' ').slice(0, 7).join(' ').slice(0, 190);
      const nowIso = new Date().toISOString();
      const nextChallengeLastRead: LastReadPosition = {
        hizb: ayah.h,
        ayahId: ayah.id,
        surah: ayah.s,
        ayahNo: ayah.a,
        preview,
        savedAt: nowIso
      };
      setChallengeLastRead(nextChallengeLastRead);
      saveGuestRibbons(lastReadRef.current, nextChallengeLastRead);

      const uid = auth.currentUser?.uid;
      if (uid) {
        persistReadingState(
          uid,
          challengeRef.current,
          lastReadRef.current,
          settingsRef.current,
          reciterIdRef.current,
          nextChallengeLastRead
        );
      }
    },
    [persistReadingState]
  );

  const saveLastRead = useCallback(
    (hizb: number, ayahId?: number) => {
      const current = lastReadRef.current;
      // Preserve an explicitly saved resume verse from another Hizb so browsing never corrupts saved ribbons
      if (!ayahId && current.ayahId) {
        return;
      }
      const nextLastRead: LastReadPosition = ayahId
        ? { ...current, hizb, ayahId }
        : { hizb };
      setLastRead(nextLastRead);
      saveGuestRibbons(nextLastRead, challengeLastReadRef.current);
      if (auth.currentUser) {
        persistReadingState(
          auth.currentUser.uid,
          challengeRef.current,
          nextLastRead,
          settingsRef.current,
          reciterIdRef.current,
          challengeLastReadRef.current
        );
      }
    },
    [persistReadingState]
  );

  const updateSettings = useCallback(
    (patch: Partial<ReaderSettings>) => {
      const nextSettings = { ...settingsRef.current, ...patch };
      setSettings(nextSettings);
      if (auth.currentUser) {
        persistReadingState(
          auth.currentUser.uid,
          challengeRef.current,
          lastReadRef.current,
          nextSettings,
          reciterIdRef.current,
          challengeLastReadRef.current
        );
      }
    },
    [persistReadingState]
  );

  const saveSyncedReciterId = useCallback(
    (reciterId: string) => {
      setSyncedReciterId(reciterId);
      if (auth.currentUser) {
        persistReadingState(
          auth.currentUser.uid,
          challengeRef.current,
          lastReadRef.current,
          settingsRef.current,
          reciterId,
          challengeLastReadRef.current
        );
      }
    },
    [persistReadingState]
  );

  const hasPendingWrites = statePending || bookmarksPending;

  const syncStatus: SyncStatus = useMemo(() => {
    if (!user) return isOnline ? 'idle' : 'offline';
    if (hasSyncError) return 'error';
    if (!isOnline) return hasPendingWrites ? 'pending' : 'offline';
    if (hasPendingWrites || !initialLoaded) return 'syncing';
    return 'synced';
  }, [user, isOnline, hasSyncError, hasPendingWrites, initialLoaded]);

  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey());
  useEffect(() => {
    const id = window.setInterval(() => {
      const next = getLocalDateKey();
      setTodayKey((prev) => (prev === next ? prev : next));
    }, 60_000);
    return () => window.clearInterval(id);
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
    user,
    authReady,
    initialLoaded,
    isOnline,
    hasPendingWrites,
    authNotice,
    dismissAuthNotice: () => setAuthNotice(null),
    syncStatus,
    handleSignIn,
    handleSignOut,
    challenge,
    stats,
    bookmarks,
    bookmarkSet,
    lastRead,
    challengeLastRead,
    settings,
    syncedReciterId,
    toggleHizbComplete,
    startNewKhatma,
    toggleBookmark,
    saveRegularResumeAyah,
    saveChallengeResumeAyah,
    saveLastRead,
    updateSettings,
    saveSyncedReciterId
  };
}
