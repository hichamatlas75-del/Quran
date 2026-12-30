import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { convertAyahSpanTo } from 'quran-meta/warsh';
import type { WarshAyah, WarshReciter } from '../types/quran';
import { WARSH_RECITERS, buildSurahAudioUrl } from '../data/reciters';
import { WARSH_SURAHS } from '../data/warshMeta';
import {
  checkHizbAudioCached,
  downloadHizbAudioOffline,
  getCachedTiming,
  getSyncBlobUrl,
  isOfflineAudioSupported,
  removeHizbAudioOffline,
  storeCachedTiming,
  warmBlobUrlIfCached
} from '../utils/offlineAudioCache';

const RECITER_STORAGE_KEY = 'mushaf_warsh_reciter_v2';

export interface AyahTimingEntry {
  ayahId: number;   // Warsh global ayah id (1..6214)
  surah: number;    // 1..114
  ayahNo: number;   // Warsh ayah number in surah
  startMs: number;  // Exact millisecond start in Surah MP3
  endMs: number;    // Exact millisecond end in Surah MP3
}

interface RawTimingItem {
  a: number;
  s: number;
  e: number;
}

// Client-side memory cache: `${readId}:${surah}` -> RawTimingItem[]
const clientTimingCache = new Map<string, RawTimingItem[]>();

function loadSavedReciter(): WarshReciter {
  try {
    const id = localStorage.getItem(RECITER_STORAGE_KEY);
    const found = WARSH_RECITERS.find((r) => r.id === id);
    if (found) return found;
  } catch {
    // Ignore
  }
  return WARSH_RECITERS[0]; // Default: Sheikh Omar Al-Qazabri (Warsh, exact millisecond sync!)
}

function normalizeTimingItems(raw: unknown[]): RawTimingItem[] {
  return raw
    .map((item) => {
      const rec = item as Record<string, unknown>;
      return {
        a: Number(rec.a ?? rec.ayah),
        s: Number(rec.s ?? rec.start_time),
        e: Number(rec.e ?? rec.end_time)
      };
    })
    .filter((x) => Number.isFinite(x.a) && x.a >= 1 && Number.isFinite(x.s) && Number.isFinite(x.e))
    .sort((x, y) => x.a - y.a);
}

async function fetchRawSurahTiming(readId: number, surah: number): Promise<RawTimingItem[]> {
  const key = `${readId}:${surah}`;
  const cached = clientTimingCache.get(key);
  if (cached) return cached;

  // Check persistent offline Cache Storage first (works 100% in Airplane Mode!)
  const offlineCached = await getCachedTiming(readId, surah);
  if (offlineCached) {
    const normalized = normalizeTimingItems(offlineCached);
    if (normalized.length > 0) {
      clientTimingCache.set(key, normalized);
      return normalized;
    }
  }

  // Try fast local server cache first, then fallback directly to MP3Quran CORS API
  const urls = [
    `/api/ayat-timing?surah=${surah}&read=${readId}`,
    `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${readId}`
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const json = await res.json();
      if (!Array.isArray(json) || json.length === 0) continue;
      const normalized = normalizeTimingItems(json);

      if (normalized.length > 0) {
        clientTimingCache.set(key, normalized);
        storeCachedTiming(readId, surah, normalized).catch(() => {});
        return normalized;
      }
    } catch {
      // Try next URL
    }
  }
  return [];
}

// Map raw MP3Quran millisecond timings (Warsh or Hafs) onto our Warsh ayahs with 100% span accuracy
function mapTimingsToWarshAyahs(
  raw: RawTimingItem[],
  surahAyahs: WarshAyah[],
  riwayah: 'warsh' | 'hafs'
): AyahTimingEntry[] {
  if (raw.length === 0 || surahAyahs.length === 0) return [];
  const byAyahNo = new Map<number, RawTimingItem>();
  for (const r of raw) byAyahNo.set(r.a, r);

  // Case 1: Native Warsh timing (same ayah count & exact 1-to-1 numbering!)
  if (riwayah === 'warsh' && raw.length === surahAyahs.length) {
    return surahAyahs.map((ayah) => {
      const hit = byAyahNo.get(ayah.a);
      return {
        ayahId: ayah.id,
        surah: ayah.s,
        ayahNo: ayah.a,
        startMs: hit ? hit.s : 0,
        endMs: hit ? hit.e : 0
      };
    });
  }

  // Case 2: Hafs timing mapped accurately onto Warsh ayahs using convertAyahSpanTo
  // Also detects when two consecutive Warsh ayahs share one Hafs ayah (e.g. Al-Fatiha 6 & 7 -> Hafs 1:7) and splits cleanly by character ratio!
  const spans = surahAyahs.map((ayah) => {
    try {
      const span = convertAyahSpanTo(
        ayah.s as Parameters<typeof convertAyahSpanTo>[0],
        ayah.a as Parameters<typeof convertAyahSpanTo>[1],
        'Hafs'
      );
      const range = span[1];
      const startHafs = Array.isArray(range) ? range[0] : range;
      const endHafs = Array.isArray(range) ? range[1] : range;
      return { ayah, startHafs, endHafs };
    } catch {
      return { ayah, startHafs: ayah.ha, endHafs: ayah.ha };
    }
  });

  // Group Warsh ayahs that share the exact same single Hafs ayah (for proportional split)
  const sharedGroups = new Map<string, number[]>();
  spans.forEach((sp, idx) => {
    if (sp.startHafs === sp.endHafs) {
      const k = `${sp.startHafs}`;
      const list = sharedGroups.get(k);
      if (list) list.push(idx);
      else sharedGroups.set(k, [idx]);
    }
  });

  return spans.map((sp, idx) => {
    const startRec = byAyahNo.get(sp.startHafs);
    const endRec = byAyahNo.get(sp.endHafs);
    if (!startRec || !endRec) {
      return { ayahId: sp.ayah.id, surah: sp.ayah.s, ayahNo: sp.ayah.a, startMs: 0, endMs: 0 };
    }

    // If multiple Warsh ayahs map into a single Hafs ayah (e.g. 1:6 & 1:7 -> Hafs 1:7), split its ms window proportionally
    if (sp.startHafs === sp.endHafs) {
      const group = sharedGroups.get(`${sp.startHafs}`);
      if (group && group.length > 1) {
        const totalChars = group.reduce((sum, gi) => sum + Math.max(4, spans[gi].ayah.plain.length), 0);
        const pos = group.indexOf(idx);
        let beforeChars = 0;
        for (let k = 0; k < pos; k++) {
          beforeChars += Math.max(4, spans[group[k]].ayah.plain.length);
        }
        const myChars = Math.max(4, sp.ayah.plain.length);
        const spanMs = Math.max(0, endRec.e - startRec.s);
        return {
          ayahId: sp.ayah.id,
          surah: sp.ayah.s,
          ayahNo: sp.ayah.a,
          startMs: Math.round(startRec.s + (beforeChars / totalChars) * spanMs),
          endMs: Math.round(startRec.s + ((beforeChars + myChars) / totalChars) * spanMs)
        };
      }
    }

    return {
      ayahId: sp.ayah.id,
      surah: sp.ayah.s,
      ayahNo: sp.ayah.a,
      startMs: startRec.s,
      endMs: endRec.e
    };
  });
}

// Fast O(log n) lookup of active ayah at currentMs
function findEntryAtMs(entries: AyahTimingEntry[], currentMs: number): AyahTimingEntry | null {
  if (entries.length === 0) return null;
  if (currentMs < entries[0].startMs) return entries[0];
  let lo = 0;
  let hi = entries.length - 1;
  let best = entries[0];
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const item = entries[mid];
    if (currentMs >= item.startMs && currentMs < item.endMs) {
      return item;
    }
    if (currentMs < item.startMs) {
      hi = mid - 1;
    } else {
      best = item;
      lo = mid + 1;
    }
  }
  return best;
}

export function useAudioPlayer(
  hizbAyahs: WarshAyah[],
  bySurah: Map<number, WarshAyah[]>,
  currentHizb: number,
  syncedReciterId?: string,
  onReciterChange?: (reciterId: string) => void
) {
  // Single user-gesture-unlocked HTMLAudioElement (100% iOS Safari & Android Chrome reliable!)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [reciter, setReciterState] = useState<WarshReciter>(() => loadSavedReciter());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [activeAyahId, setActiveAyahId] = useState<number | null>(null);
  const [activeSurahNumber, setActiveSurahNumber] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [repeatAyah, setRepeatAyah] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [timingReady, setTimingReady] = useState(false);
  const [ayahProgress, setAyahProgress] = useState(0); // 0..1 within currently recited ayah
  const [isHizbCached, setIsHizbCached] = useState(false);
  const [downloadingAudio, setDownloadingAudio] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<{ done: number; total: number } | null>(null);
  const offlineAudioSupported = useMemo(() => isOfflineAudioSupported(), []);

  // Sync preferred reciter when updated from another device
  useEffect(() => {
    if (!syncedReciterId) return;
    const found = WARSH_RECITERS.find((r) => r.id === syncedReciterId);
    if (found && found.id !== reciter.id && !isPlaying) {
      setReciterState(found);
    }
  }, [syncedReciterId, reciter.id, isPlaying]);

  // Mutable refs for 60fps requestAnimationFrame loop without React re-render stalls
  const hizbAyahsRef = useRef(hizbAyahs);
  const bySurahRef = useRef(bySurah);
  const reciterRef = useRef(reciter);
  const activeAyahIdRef = useRef(activeAyahId);
  const activeSurahRef = useRef(activeSurahNumber);
  const repeatAyahRef = useRef(repeatAyah);
  const playbackRateRef = useRef(playbackRate);
  const currentTimingsRef = useRef<AyahTimingEntry[]>([]);
  const pendingSeekMsRef = useRef<number | null>(null);
  const hizbEndMsRef = useRef<number | null>(null);
  const lastProgressValRef = useRef(0);
  const lastProgressTsRef = useRef(0);

  hizbAyahsRef.current = hizbAyahs;
  bySurahRef.current = bySurah;
  reciterRef.current = reciter;
  activeAyahIdRef.current = activeAyahId;
  activeSurahRef.current = activeSurahNumber;
  repeatAyahRef.current = repeatAyah;
  playbackRateRef.current = playbackRate;

  // Keep activeSurahNumber synced to current Hizb's first surah when idle
  useEffect(() => {
    if (!isPlaying && hizbAyahs.length > 0) {
      setActiveSurahNumber(hizbAyahs[0].s);
    }
  }, [currentHizb, hizbAyahs, isPlaying]);

  // Pre-fetch millisecond timing JSON for ALL surahs in the current Hizb (in polite batches of 4, including Hizb 59–60)
  // and warm offline Blob URLs + cache status for instant Airplane-Mode playback!
  useEffect(() => {
    if (hizbAyahs.length === 0) return;
    let cancelled = false;
    const surahsInHizb = Array.from(new Set(hizbAyahs.map((a) => a.s)));

    checkHizbAudioCached(reciter, surahsInHizb).then((cached) => {
      if (!cancelled) setIsHizbCached(cached);
    });

    (async () => {
      const BATCH_SIZE = 4;
      for (let i = 0; i < surahsInHizb.length; i += BATCH_SIZE) {
        if (cancelled) return;
        const batch = surahsInHizb.slice(i, i + BATCH_SIZE);
        await Promise.all(
          batch.map(async (s) => {
            await fetchRawSurahTiming(reciter.timingReadId, s).catch(() => {});
            await warmBlobUrlIfCached(buildSurahAudioUrl(reciter, s)).catch(() => {});
          })
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [currentHizb, hizbAyahs, reciter]);

  const loadSurahAndPlay = useCallback(
    async (surahNumber: number, targetReciter: WarshReciter, targetAyah?: WarshAyah) => {
      const audio = audioRef.current;
      if (!audio) return;

      const remoteUrl = buildSurahAudioUrl(targetReciter, surahNumber);
      const url = getSyncBlobUrl(remoteUrl) ?? remoteUrl;
      const surahAyahs = bySurahRef.current.get(surahNumber) ?? [];
      const hizbList = hizbAyahsRef.current;
      const chosenAyah = targetAyah ?? hizbList.find((a) => a.s === surahNumber) ?? surahAyahs[0];

      setAudioError(null);
      setActiveSurahNumber(surahNumber);
      if (chosenAyah) {
        setActiveAyahId(chosenAyah.id);
        activeAyahIdRef.current = chosenAyah.id;
      }

      const applyMappedTimings = (rawTimings: RawTimingItem[]) => {
        const mapped = mapTimingsToWarshAyahs(rawTimings, surahAyahs, targetReciter.riwayah);
        currentTimingsRef.current = mapped;
        setTimingReady(mapped.length > 0);

        const lastAyahOfSurahInHizb = [...hizbList].reverse().find((a) => a.s === surahNumber);
        const lastEntryInHizb = lastAyahOfSurahInHizb
          ? mapped.find((m) => m.ayahId === lastAyahOfSurahInHizb.id)
          : null;
        const isLastSurahOfHizb =
          hizbList.length > 0 && hizbList[hizbList.length - 1].s === surahNumber;
        hizbEndMsRef.current =
          isLastSurahOfHizb && lastEntryInHizb && lastEntryInHizb.endMs > 0
            ? lastEntryInHizb.endMs
            : null;

        let startMs = 0;
        if (chosenAyah) {
          const entry = mapped.find((m) => m.ayahId === chosenAyah.id);
          if (entry && entry.startMs >= 0) startMs = entry.startMs;
        }
        return startMs;
      };

      const cacheKey = `${targetReciter.timingReadId}:${surahNumber}`;
      const cachedRaw = clientTimingCache.get(cacheKey);

      // SYNCHRONOUS FAST-PATH (already pre-cached on Hizb load -> 0ms delay & 100% iOS gesture-safe!)
      if (cachedRaw) {
        const startMs = applyMappedTimings(cachedRaw);
        if ((audio.src === url || audio.src === remoteUrl) && audio.readyState >= 1) {
          audio.currentTime = startMs / 1000;
          setCurrentTime(startMs / 1000);
          audio.playbackRate = playbackRateRef.current;
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              setIsBuffering(false);
            })
            .catch(() => setIsPlaying(false));
          return;
        }

        pendingSeekMsRef.current = startMs;
        setIsBuffering(true);
        audio.src = url;
        audio.playbackRate = playbackRateRef.current;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsBuffering(false);
          })
          .catch((err) => {
            console.error('Audio play error:', err);
            setIsPlaying(false);
            setIsBuffering(false);
            setAudioError('تعذر تشغيل التلاوة الصوتية. تأكد من الاتصال بالإنترنت أو احفظ الحزب للاستماع أوفلاين.');
          });
        return;
      }

      // COLD CACHE PATH: Start audio.play() synchronously inside user gesture first (unlocks iOS Safari),
      // while fetching exact millisecond timing JSON in parallel, then snap immediately to startMs!
      setIsBuffering(true);
      if (audio.src !== url) {
        audio.src = url;
      }
      audio.playbackRate = playbackRateRef.current;
      const playPromise = audio.play();

      const rawTimings = await fetchRawSurahTiming(targetReciter.timingReadId, surahNumber);
      const startMs = applyMappedTimings(rawTimings);

      if (audio.readyState >= 1 && audio.duration > 0) {
        const targetSec = Math.max(0, Math.min(audio.duration - 0.25, startMs / 1000));
        audio.currentTime = targetSec;
        setCurrentTime(targetSec);
      } else {
        pendingSeekMsRef.current = startMs;
      }

      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch((err) => {
          console.error('Audio play error:', err);
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError('تعذر تشغيل التلاوة الصوتية. تأكد من الاتصال بالإنترنت أو احفظ الحزب للاستماع أوفلاين.');
        });
    },
    []
  );

  // Initialize singleton Audio element & event handlers
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      const dur = audio.duration || 0;
      setDuration(dur);
      if (pendingSeekMsRef.current !== null && dur > 0) {
        const targetSec = Math.max(0, Math.min(dur - 0.25, pendingSeekMsRef.current / 1000));
        audio.currentTime = targetSec;
        setCurrentTime(targetSec);
        pendingSeekMsRef.current = null;
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleWaiting = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);
    const handlePlaying = () => {
      setIsBuffering(false);
      setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setIsBuffering(false);
      setIsPlaying(false);
      setAudioError('تعذر تحميل الملف الصوتي حالياً. جرّب قارئاً آخر أو احفظ الحزب للاستماع أوفلاين.');
    };

    const handleEnded = () => {
      // Check if the current Hizb continues into the next Surah!
      const list = hizbAyahsRef.current;
      const currSurah = activeSurahRef.current;
      const surahsInHizb = Array.from(new Set(list.map((a) => a.s)));
      const sIdx = surahsInHizb.indexOf(currSurah);
      if (sIdx >= 0 && sIdx + 1 < surahsInHizb.length) {
        const nextSurah = surahsInHizb[sIdx + 1];
        const firstAyahOfNextSurah = list.find((a) => a.s === nextSurah);
        loadSurahAndPlay(nextSurah, reciterRef.current, firstAyahOfNextSurah);
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [loadSurahAndPlay]);

  // 60 FPS requestAnimationFrame loop for exact millisecond ayah highlight WITHOUT causing 60fps full-app React re-renders!
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = (nowTs: number) => {
      const audio = audioRef.current;
      const entries = currentTimingsRef.current;

      if (audio && !audio.paused && entries.length > 0) {
        const nowMs = audio.currentTime * 1000;

        // Repeat active ayah seamlessly when repeatAyah is ON
        if (repeatAyahRef.current && activeAyahIdRef.current !== null) {
          const activeEntry = entries.find((e) => e.ayahId === activeAyahIdRef.current);
          if (activeEntry && activeEntry.endMs > activeEntry.startMs && nowMs >= activeEntry.endMs - 40) {
            audio.currentTime = activeEntry.startMs / 1000;
            rafRef.current = requestAnimationFrame(tick);
            return;
          }
        }

        // Stop cleanly at end of current Hizb if the Surah extends beyond the Hizb
        if (hizbEndMsRef.current !== null && nowMs >= hizbEndMsRef.current + 120) {
          audio.pause();
          setIsPlaying(false);
          return;
        }

        const matched = findEntryAtMs(entries, nowMs);
        if (matched) {
          if (matched.ayahId !== activeAyahIdRef.current) {
            activeAyahIdRef.current = matched.ayahId;
            setActiveAyahId(matched.ayahId);
            lastProgressValRef.current = 0;
            lastProgressTsRef.current = nowTs;
            setAyahProgress(0);
          } else {
            const span = Math.max(1, matched.endMs - matched.startMs);
            const pct = Math.max(0, Math.min(1, (nowMs - matched.startMs) / span));
            // Throttle React state updates (~5 FPS / >= 5% delta) so Mushaf does not re-render 60 times/sec!
            if (
              Math.abs(pct - lastProgressValRef.current) >= 0.05 &&
              nowTs - lastProgressTsRef.current >= 180
            ) {
              lastProgressValRef.current = pct;
              lastProgressTsRef.current = nowTs;
              setAyahProgress(pct);
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying]);

  // Update MediaSession metadata for mobile lock screen & notification controls
  useEffect(() => {
    if ('mediaSession' in navigator) {
      const surah = WARSH_SURAHS[activeSurahNumber - 1];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `الحزب ${currentHizb} — سورة ${surah?.nameAr ?? ''}`,
        artist: reciter.nameAr,
        album: 'المصحف المغربي — رواية ورش عن نافع'
      });
    }
  }, [reciter, activeSurahNumber, activeAyahId, currentHizb]);

  const setReciter = useCallback(
    (nextReciter: WarshReciter) => {
      try {
        localStorage.setItem(RECITER_STORAGE_KEY, nextReciter.id);
      } catch {
        // Ignore
      }
      setReciterState(nextReciter);
      onReciterChange?.(nextReciter.id);
      setAudioError(null);
      if (isPlaying) {
        const currentAyah = hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
        const targetSurah = currentAyah?.s ?? activeSurahNumber;
        loadSurahAndPlay(targetSurah, nextReciter, currentAyah);
      }
    },
    [isPlaying, hizbAyahs, activeAyahId, activeSurahNumber, loadSurahAndPlay, onReciterChange]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      return;
    }
    const targetAyah = hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
    const targetSurah = targetAyah?.s ?? activeSurahNumber;
    const remoteUrl = buildSurahAudioUrl(reciter, targetSurah);
    const localUrl = getSyncBlobUrl(remoteUrl);
    if ((audio.src === remoteUrl || (localUrl && audio.src === localUrl)) && audio.currentTime > 0 && !audio.ended) {
      audio.play().catch(() => setIsPlaying(false));
      return;
    }
    loadSurahAndPlay(targetSurah, reciter, targetAyah);
  }, [isPlaying, reciter, hizbAyahs, activeAyahId, activeSurahNumber, loadSurahAndPlay]);

  const playFromAyah = useCallback(
    (ayah: WarshAyah) => {
      loadSurahAndPlay(ayah.s, reciter, ayah);
    },
    [reciter, loadSurahAndPlay]
  );

  const playSurah = useCallback(
    (surahNumber: number) => {
      const firstAyah = (bySurahRef.current.get(surahNumber) ?? [])[0];
      loadSurahAndPlay(surahNumber, reciter, firstAyah);
    },
    [reciter, loadSurahAndPlay]
  );

  const nextTrack = useCallback(() => {
    const idx = hizbAyahs.findIndex((a) => a.id === activeAyahId);
    if (idx >= 0 && idx + 1 < hizbAyahs.length) {
      const nextAyah = hizbAyahs[idx + 1];
      loadSurahAndPlay(nextAyah.s, reciter, nextAyah);
    } else if (hizbAyahs.length > 0 && idx === -1) {
      loadSurahAndPlay(hizbAyahs[0].s, reciter, hizbAyahs[0]);
    }
  }, [hizbAyahs, activeAyahId, reciter, loadSurahAndPlay]);

  const prevTrack = useCallback(() => {
    const idx = hizbAyahs.findIndex((a) => a.id === activeAyahId);
    if (idx > 0) {
      const prevAyah = hizbAyahs[idx - 1];
      loadSurahAndPlay(prevAyah.s, reciter, prevAyah);
    }
  }, [hizbAyahs, activeAyahId, reciter, loadSurahAndPlay]);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
    const matched = findEntryAtMs(currentTimingsRef.current, seconds * 1000);
    if (matched) {
      activeAyahIdRef.current = matched.ayahId;
      setActiveAyahId(matched.ayahId);
    }
  }, []);

  const cyclePlaybackRate = useCallback(() => {
    const rates = [0.75, 1, 1.25, 1.5];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  }, [playbackRate]);

  const downloadCurrentHizbAudio = useCallback(async () => {
    if (downloadingAudio || hizbAyahs.length === 0) return;
    const surahsInHizb = Array.from(new Set(hizbAyahs.map((a) => a.s)));
    setDownloadingAudio(true);
    setAudioError(null);
    setDownloadProgress({ done: 0, total: surahsInHizb.length });
    try {
      await downloadHizbAudioOffline(reciter, surahsInHizb, (done, total) => {
        setDownloadProgress({ done, total });
      });
      setIsHizbCached(true);
    } catch (err) {
      console.error('Offline audio download failed:', err);
      setAudioError('تعذر حفظ صوت الحزب بدون إنترنت. تأكد من الاتصال بالإنترنت ومساحة التخزين.');
    } finally {
      setDownloadingAudio(false);
      setDownloadProgress(null);
    }
  }, [downloadingAudio, hizbAyahs, reciter]);

  const clearCurrentHizbAudio = useCallback(async () => {
    const surahsInHizb = Array.from(new Set(hizbAyahs.map((a) => a.s)));
    await removeHizbAudioOffline(reciter, surahsInHizb);
    setIsHizbCached(false);
  }, [hizbAyahs, reciter]);

  const hizbAyahIndex = useMemo(() => {
    if (!activeAyahId) return 0;
    const idx = hizbAyahs.findIndex((a) => a.id === activeAyahId);
    return idx >= 0 ? idx + 1 : 0;
  }, [hizbAyahs, activeAyahId]);

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return {
    reciter,
    setReciter,
    isPlaying,
    isBuffering,
    timingReady,
    activeAyahId,
    activeSurahNumber,
    currentTime,
    duration,
    progressPercent,
    ayahProgress,
    hizbAyahIndex,
    hizbAyahTotal: hizbAyahs.length,
    playbackRate,
    repeatAyah,
    setRepeatAyah,
    audioError,
    offlineAudioSupported,
    isHizbCached,
    downloadingAudio,
    downloadProgress,
    downloadCurrentHizbAudio,
    clearCurrentHizbAudio,
    togglePlay,
    playFromAyah,
    playSurah,
    nextTrack,
    prevTrack,
    seekTo,
    cyclePlaybackRate
  };
}
