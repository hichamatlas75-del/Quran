import { useState, useEffect, useCallback, useRef } from 'react';
import type { User } from 'firebase/auth';
import { doc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';
import { auth, db, logFirestoreError, OperationType } from '../firebase';
import type { PrayerMethodId, SpiritualState } from '../types/quran';
import { getLocalDateKey } from './useDailyChallenge';

const GUEST_STORAGE_KEY = 'mushaf_spiritual_guest_v1';

function buildDefaultSpiritualState(): SpiritualState {
  const today = getLocalDateKey();
  return {
    tasbihTotal: 0,
    tasbihToday: 0,
    tasbihTodayDate: today,
    tasbihPhraseId: 'subhanallah',
    tasbihTarget: 33,
    tasbihCurrent: 0,
    prayerCityName: 'الدار البيضاء',
    prayerLat: 33.5731,
    prayerLng: -7.5898,
    prayerMethod: 'morocco',
    adhkarDoneDate: today,
    adhkarDoneIds: []
  };
}

const VALID_METHODS = new Set<PrayerMethodId>([
  'morocco',
  'mwl',
  'umm_al_qura',
  'egypt',
  'uoif',
  'isna'
]);

function loadGuestSpiritualState(): SpiritualState {
  const fallback = buildDefaultSpiritualState();
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw) as Partial<SpiritualState>;
    const today = getLocalDateKey();
    const isSameTasbihDay = d.tasbihTodayDate === today;
    const isSameAdhkarDay = d.adhkarDoneDate === today;
    return {
      tasbihTotal: typeof d.tasbihTotal === 'number' ? d.tasbihTotal : 0,
      tasbihToday: isSameTasbihDay && typeof d.tasbihToday === 'number' ? d.tasbihToday : 0,
      tasbihTodayDate: today,
      tasbihPhraseId: typeof d.tasbihPhraseId === 'string' ? d.tasbihPhraseId : 'subhanallah',
      tasbihTarget: typeof d.tasbihTarget === 'number' ? d.tasbihTarget : 33,
      tasbihCurrent: typeof d.tasbihCurrent === 'number' ? d.tasbihCurrent : 0,
      prayerCityName: typeof d.prayerCityName === 'string' ? d.prayerCityName : 'الدار البيضاء',
      prayerLat: typeof d.prayerLat === 'number' ? d.prayerLat : 33.5731,
      prayerLng: typeof d.prayerLng === 'number' ? d.prayerLng : -7.5898,
      prayerMethod: d.prayerMethod && VALID_METHODS.has(d.prayerMethod) ? d.prayerMethod : 'morocco',
      adhkarDoneDate: today,
      adhkarDoneIds:
        isSameAdhkarDay && Array.isArray(d.adhkarDoneIds)
          ? d.adhkarDoneIds.filter((x): x is string => typeof x === 'string').slice(0, 40)
          : []
    };
  } catch {
    return fallback;
  }
}

function saveGuestSpiritualState(next: SpiritualState) {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

export function useSpiritualSync(user: User | null) {
  const [state, setState] = useState<SpiritualState>(() => loadGuestSpiritualState());
  const [pendingSync, setPendingSync] = useState(false);
  const [hasSyncError, setHasSyncError] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Debounce rapid tasbih taps (450ms) so fast counting writes cleanly to IndexedDB / cloud
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const writeToCloud = useCallback((uid: string, next: SpiritualState) => {
    const path = `spiritualState/${uid}`;
    const today = getLocalDateKey();
    const safeMethod: PrayerMethodId = VALID_METHODS.has(next.prayerMethod)
      ? next.prayerMethod
      : 'morocco';

    setHasSyncError(false);
    const payload = {
      ownerId: uid,
      tasbihTotal: Math.max(0, Math.min(10000000, Math.round(next.tasbihTotal || 0))),
      tasbihToday: Math.max(0, Math.min(100000, Math.round(next.tasbihToday || 0))),
      tasbihTodayDate: String(next.tasbihTodayDate || today).slice(0, 16),
      tasbihPhraseId: String(next.tasbihPhraseId || 'subhanallah').slice(0, 48),
      tasbihTarget: Math.max(1, Math.min(10000, Math.round(next.tasbihTarget || 33))),
      tasbihCurrent: Math.max(0, Math.min(100000, Math.round(next.tasbihCurrent || 0))),
      prayerCityName: String(next.prayerCityName || 'الدار البيضاء').slice(0, 80),
      prayerLat: Math.max(-90, Math.min(90, Number(next.prayerLat) || 33.5731)),
      prayerLng: Math.max(-180, Math.min(180, Number(next.prayerLng) || -7.5898)),
      prayerMethod: safeMethod,
      adhkarDoneDate: String(next.adhkarDoneDate || today).slice(0, 16),
      adhkarDoneIds: Array.isArray(next.adhkarDoneIds)
        ? next.adhkarDoneIds.map((id) => String(id).slice(0, 40)).slice(0, 40)
        : [],
      updatedAt: new Date().toISOString()
    };

    // Queues into IndexedDB immediately when offline and auto-flushes to Firestore upon reconnect!
    setDoc(doc(db, 'spiritualState', uid), payload).catch((err) => {
      setHasSyncError(true);
      logFirestoreError(err, OperationType.WRITE, path);
    });
  }, []);

  const scheduleCloudWrite = useCallback(
    (next: SpiritualState, immediate = false) => {
      saveGuestSpiritualState(next);
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      if (immediate) {
        writeToCloud(uid, next);
      } else {
        saveTimerRef.current = setTimeout(() => {
          writeToCloud(uid, stateRef.current);
        }, 450);
      }
    },
    [writeToCloud]
  );

  // Scoped real-time + Offline IndexedDB Firestore listener on spiritualState/{uid}
  useEffect(() => {
    let unsub: Unsubscribe | null = null;

    if (!user) {
      setPendingSync(false);
      setHasSyncError(false);
      setState(loadGuestSpiritualState());
      return;
    }

    const ref = doc(db, 'spiritualState', user.uid);
    unsub = onSnapshot(
      ref,
      { includeMetadataChanges: true },
      (snap) => {
        setPendingSync(snap.metadata.hasPendingWrites);
        setHasSyncError(false);
        const today = getLocalDateKey();

        if (snap.exists()) {
          const d = snap.data();
          const isSameTasbihDay = d.tasbihTodayDate === today;
          const isSameAdhkarDay = d.adhkarDoneDate === today;
          setState({
            tasbihTotal: typeof d.tasbihTotal === 'number' ? d.tasbihTotal : 0,
            tasbihToday: isSameTasbihDay && typeof d.tasbihToday === 'number' ? d.tasbihToday : 0,
            tasbihTodayDate: today,
            tasbihPhraseId: typeof d.tasbihPhraseId === 'string' ? d.tasbihPhraseId : 'subhanallah',
            tasbihTarget: typeof d.tasbihTarget === 'number' ? d.tasbihTarget : 33,
            tasbihCurrent: typeof d.tasbihCurrent === 'number' ? d.tasbihCurrent : 0,
            prayerCityName: typeof d.prayerCityName === 'string' ? d.prayerCityName : 'الدار البيضاء',
            prayerLat: typeof d.prayerLat === 'number' ? d.prayerLat : 33.5731,
            prayerLng: typeof d.prayerLng === 'number' ? d.prayerLng : -7.5898,
            prayerMethod: VALID_METHODS.has(d.prayerMethod) ? d.prayerMethod : 'morocco',
            adhkarDoneDate: today,
            adhkarDoneIds:
              isSameAdhkarDay && Array.isArray(d.adhkarDoneIds)
                ? d.adhkarDoneIds.filter((x): x is string => typeof x === 'string')
                : []
          });
        } else if (!snap.metadata.fromCache) {
          // Offline safety guard: only create initial cloud doc when server confirms absence
          writeToCloud(user.uid, stateRef.current);
        }
      },
      (err) => {
        setHasSyncError(true);
        logFirestoreError(err, OperationType.GET, `spiritualState/${user.uid}`);
      }
    );

    return () => {
      unsub?.();
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [user, writeToCloud]);

  const incrementTasbih = useCallback(() => {
    const today = getLocalDateKey();
    const prev = stateRef.current;
    const todayBase = prev.tasbihTodayDate === today ? prev.tasbihToday : 0;
    const next: SpiritualState = {
      ...prev,
      tasbihCurrent: prev.tasbihCurrent + 1,
      tasbihToday: todayBase + 1,
      tasbihTodayDate: today,
      tasbihTotal: prev.tasbihTotal + 1
    };
    setState(next);
    scheduleCloudWrite(next, false);
  }, [scheduleCloudWrite]);

  const resetCurrentTasbih = useCallback(() => {
    const next: SpiritualState = { ...stateRef.current, tasbihCurrent: 0 };
    setState(next);
    scheduleCloudWrite(next, true);
  }, [scheduleCloudWrite]);

  const selectTasbihPhrase = useCallback(
    (phraseId: string, defaultTarget: number) => {
      const next: SpiritualState = {
        ...stateRef.current,
        tasbihPhraseId: phraseId,
        tasbihTarget: defaultTarget,
        tasbihCurrent: 0
      };
      setState(next);
      scheduleCloudWrite(next, true);
    },
    [scheduleCloudWrite]
  );

  const setTasbihTarget = useCallback(
    (target: number) => {
      const next: SpiritualState = { ...stateRef.current, tasbihTarget: target };
      setState(next);
      scheduleCloudWrite(next, true);
    },
    [scheduleCloudWrite]
  );

  const markDhikrDone = useCallback(
    (dhikrId: string) => {
      const today = getLocalDateKey();
      const prev = stateRef.current;
      const baseList = prev.adhkarDoneDate === today ? prev.adhkarDoneIds : [];
      if (baseList.includes(dhikrId)) return;
      const next: SpiritualState = {
        ...prev,
        adhkarDoneDate: today,
        adhkarDoneIds: [...baseList, dhikrId].slice(0, 40)
      };
      setState(next);
      scheduleCloudWrite(next, true);
    },
    [scheduleCloudWrite]
  );

  const resetAdhkarDay = useCallback(() => {
    const today = getLocalDateKey();
    const next: SpiritualState = {
      ...stateRef.current,
      adhkarDoneDate: today,
      adhkarDoneIds: []
    };
    setState(next);
    scheduleCloudWrite(next, true);
  }, [scheduleCloudWrite]);

  const updatePrayerLocation = useCallback(
    (cityName: string, lat: number, lng: number, method?: PrayerMethodId) => {
      const prev = stateRef.current;
      const next: SpiritualState = {
        ...prev,
        prayerCityName: cityName,
        prayerLat: lat,
        prayerLng: lng,
        prayerMethod: method ?? prev.prayerMethod
      };
      setState(next);
      scheduleCloudWrite(next, true);
    },
    [scheduleCloudWrite]
  );

  const updatePrayerMethod = useCallback(
    (method: PrayerMethodId) => {
      const next: SpiritualState = { ...stateRef.current, prayerMethod: method };
      setState(next);
      scheduleCloudWrite(next, true);
    },
    [scheduleCloudWrite]
  );

  return {
    spiritual: state,
    pendingSync,
    hasSyncError,
    incrementTasbih,
    resetCurrentTasbih,
    selectTasbihPhrase,
    setTasbihTarget,
    markDhikrDone,
    resetAdhkarDay,
    updatePrayerLocation,
    updatePrayerMethod
  };
}
