import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import type { WarshAyah, WarshReciter } from '../types/quran';
import { WARSH_RECITERS, buildAyahAudioUrl, buildSurahAudioUrl } from '../data/reciters';
import { WARSH_SURAHS } from '../data/warshMeta';

const RECITER_STORAGE_KEY = 'mushaf_warsh_reciter_v1';

function loadSavedReciter(): WarshReciter {
  try {
    const id = localStorage.getItem(RECITER_STORAGE_KEY);
    const found = WARSH_RECITERS.find((r) => r.id === id);
    if (found) return found;
  } catch {
    // Ignore
  }
  return WARSH_RECITERS[0];
}

interface SurahTimelineSegment {
  ayah: WarshAyah;
  startRatio: number; // 0..1
  endRatio: number;   // 0..1
}

// Compute weighted proportional timeline across all ayahs in a Surah for smart full-surah sync
function buildSurahTimeline(surahAyahs: WarshAyah[]): SurahTimelineSegment[] {
  if (surahAyahs.length === 0) return [];
  const weights = surahAyahs.map((a) => Math.max(10, a.plain.length + 10));
  const total = weights.reduce((acc, w) => acc + w, 0);
  let cursor = 0;
  return surahAyahs.map((ayah, idx) => {
    const startRatio = cursor / total;
    cursor += weights[idx];
    const endRatio = cursor / total;
    return { ayah, startRatio, endRatio };
  });
}

export function useAudioPlayer(
  hizbAyahs: WarshAyah[],
  bySurah: Map<number, WarshAyah[]>,
  currentHizb: number,
  onNextHizb?: () => void
) {
  // Dual-buffer Audio elements for zero-gap instant ayah transitions
  const primaryAudioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const preloadedUrlRef = useRef<string>('');
  const pendingSeekRatioRef = useRef<number | null>(null);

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

  // Fresh refs for event handlers
  const hizbAyahsRef = useRef(hizbAyahs);
  const bySurahRef = useRef(bySurah);
  const activeAyahIdRef = useRef(activeAyahId);
  const activeSurahRef = useRef(activeSurahNumber);
  const reciterRef = useRef(reciter);
  const repeatAyahRef = useRef(repeatAyah);
  const playbackRateRef = useRef(playbackRate);
  const onNextHizbRef = useRef(onNextHizb);

  hizbAyahsRef.current = hizbAyahs;
  bySurahRef.current = bySurah;
  activeAyahIdRef.current = activeAyahId;
  activeSurahRef.current = activeSurahNumber;
  reciterRef.current = reciter;
  repeatAyahRef.current = repeatAyah;
  playbackRateRef.current = playbackRate;
  onNextHizbRef.current = onNextHizb;

  // Surah timeline memo for real-time full-surah highlighting
  const activeSurahTimeline = useMemo(() => {
    const list = bySurah.get(activeSurahNumber) ?? [];
    return buildSurahTimeline(list);
  }, [bySurah, activeSurahNumber]);

  const activeSurahTimelineRef = useRef(activeSurahTimeline);
  activeSurahTimelineRef.current = activeSurahTimeline;

  // Keep activeSurahNumber synced to current Hizb's first surah when idle
  useEffect(() => {
    if (!isPlaying && hizbAyahs.length > 0) {
      setActiveSurahNumber(hizbAyahs[0].s);
    }
  }, [currentHizb, hizbAyahs, isPlaying]);

  // Preload upcoming ayah(s) so next ayah transition is instantaneous (<15ms)
  const preloadNextAyahs = useCallback((currentAyahId: number, targetReciter: WarshReciter) => {
    if (targetReciter.mode !== 'ayah') return;
    const list = hizbAyahsRef.current;
    const idx = list.findIndex((a) => a.id === currentAyahId);
    if (idx === -1) return;

    const nextAyah = list[idx + 1];
    if (nextAyah && preloadAudioRef.current) {
      const nextUrl = buildAyahAudioUrl(targetReciter, nextAyah.hs, nextAyah.ha);
      if (preloadedUrlRef.current !== nextUrl) {
        preloadedUrlRef.current = nextUrl;
        preloadAudioRef.current.src = nextUrl;
        preloadAudioRef.current.preload = 'auto';
        preloadAudioRef.current.load();
      }
    }

    // Warm browser HTTP cache for ayah +2 quietly
    const lookahead = list[idx + 2];
    if (lookahead) {
      const lookaheadUrl = buildAyahAudioUrl(targetReciter, lookahead.hs, lookahead.ha);
      fetch(lookaheadUrl, { mode: 'no-cors', cache: 'force-cache' }).catch(() => {});
    }
  }, []);

  // Pre-warm first ayah of current Hizb as soon as user opens a Hizb!
  useEffect(() => {
    if (reciter.mode === 'ayah' && hizbAyahs.length > 0 && !isPlaying && preloadAudioRef.current) {
      const first = hizbAyahs[0];
      const url = buildAyahAudioUrl(reciter, first.hs, first.ha);
      if (preloadedUrlRef.current !== url) {
        preloadedUrlRef.current = url;
        preloadAudioRef.current.src = url;
        preloadAudioRef.current.preload = 'auto';
        preloadAudioRef.current.load();
      }
    }
  }, [currentHizb, hizbAyahs, reciter, isPlaying]);

  const attachAudioListeners = useCallback(
    (audio: HTMLAudioElement) => {
      const handleTimeUpdate = () => {
        const ct = audio.currentTime || 0;
        const dur = audio.duration || 0;
        setCurrentTime(ct);

        // Real-time text sync even for full-surah Moroccan reciters (Omar Al-Qazabri, Laayoun El Kouchi, etc.)
        if (reciterRef.current.mode === 'surah' && dur > 0) {
          const surahNo = activeSurahRef.current;
          const basmalaOffset = surahNo === 9 ? 0 : Math.min(4.2, dur * 0.08);
          const effectiveDur = Math.max(1, dur - basmalaOffset);
          const ratio = Math.max(0, Math.min(0.9999, (ct - basmalaOffset) / effectiveDur));
          const timeline = activeSurahTimelineRef.current;
          if (timeline.length > 0) {
            // Binary search for fast O(log n) lookup on every timeupdate
            let lo = 0;
            let hi = timeline.length - 1;
            let matched = timeline[0];
            while (lo <= hi) {
              const mid = (lo + hi) >> 1;
              if (ratio < timeline[mid].startRatio) {
                hi = mid - 1;
              } else if (ratio >= timeline[mid].endRatio) {
                lo = mid + 1;
              } else {
                matched = timeline[mid];
                break;
              }
            }
            if (matched && matched.ayah.id !== activeAyahIdRef.current) {
              setActiveAyahId(matched.ayah.id);
            }
          }
        }
      };

      const handleLoadedMetadata = () => {
        const dur = audio.duration || 0;
        setDuration(dur);
        if (pendingSeekRatioRef.current !== null && dur > 0) {
          const surahNo = activeSurahRef.current;
          const basmalaOffset = surahNo === 9 ? 0 : Math.min(4.2, dur * 0.08);
          const targetSec = basmalaOffset + pendingSeekRatioRef.current * Math.max(1, dur - basmalaOffset);
          audio.currentTime = Math.max(0, Math.min(dur - 0.5, targetSec));
          pendingSeekRatioRef.current = null;
        }
      };

      const handleWaiting = () => setIsBuffering(true);
      const handleCanPlay = () => setIsBuffering(false);
      const handlePlaying = () => {
        setIsBuffering(false);
        setIsPlaying(true);
      };
      const handlePause = () => {
        // Ignore pause events from the inactive buffer
        if (audio === primaryAudioRef.current) {
          setIsPlaying(false);
        }
      };
      const handleError = () => {
        if (audio !== primaryAudioRef.current) return;
        setIsBuffering(false);
        setIsPlaying(false);
        setAudioError('تعذر تحميل التلاوة الصوتية حالياً. جرّب قارئاً آخر أو تحقق من الاتصال.');
      };

      const handleEnded = () => {
        if (audio !== primaryAudioRef.current) return;
        const currentReciter = reciterRef.current;
        if (currentReciter.mode === 'ayah') {
          const list = hizbAyahsRef.current;
          const currId = activeAyahIdRef.current;
          const idx = list.findIndex((a) => a.id === currId);
          if (idx === -1) {
            setIsPlaying(false);
            return;
          }
          if (repeatAyahRef.current) {
            audio.currentTime = 0;
            audio.play().catch(() => setIsPlaying(false));
            return;
          }
          if (idx + 1 < list.length) {
            const nextAyah = list[idx + 1];
            const nextUrl = buildAyahAudioUrl(currentReciter, nextAyah.hs, nextAyah.ha);

            // Instant zero-gap swap if next ayah is already preloaded in preloadAudioRef!
            if (preloadAudioRef.current && preloadedUrlRef.current === nextUrl) {
              const oldPrimary = primaryAudioRef.current;
              const readyNext = preloadAudioRef.current;
              primaryAudioRef.current = readyNext;
              preloadAudioRef.current = oldPrimary;
              preloadedUrlRef.current = '';

              setAudioError(null);
              setActiveAyahId(nextAyah.id);
              setActiveSurahNumber(nextAyah.s);
              setCurrentTime(0);
              setDuration(readyNext.duration || 0);
              readyNext.playbackRate = playbackRateRef.current;
              readyNext
                .play()
                .then(() => {
                  setIsPlaying(true);
                  setIsBuffering(false);
                })
                .catch(() => setIsPlaying(false));

              preloadNextAyahs(nextAyah.id, currentReciter);
              return;
            }

            // Standard fallback if not yet preloaded
            setActiveAyahId(nextAyah.id);
            setActiveSurahNumber(nextAyah.s);
            setCurrentTime(0);
            setIsBuffering(true);
            audio.src = nextUrl;
            audio.playbackRate = playbackRateRef.current;
            audio
              .play()
              .then(() => {
                setIsPlaying(true);
                setIsBuffering(false);
              })
              .catch(() => {
                setIsPlaying(false);
                setIsBuffering(false);
              });
            preloadNextAyahs(nextAyah.id, currentReciter);
          } else {
            setIsPlaying(false);
            setActiveAyahId(null);
          }
        } else {
          if (repeatAyahRef.current) {
            audio.currentTime = 0;
            audio.play().catch(() => setIsPlaying(false));
          } else {
            setIsPlaying(false);
          }
        }
      };

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('waiting', handleWaiting);
      audio.addEventListener('canplay', handleCanPlay);
      audio.addEventListener('playing', handlePlaying);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('error', handleError);

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('waiting', handleWaiting);
        audio.removeEventListener('canplay', handleCanPlay);
        audio.removeEventListener('playing', handlePlaying);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('error', handleError);
      };
    },
    [preloadNextAyahs]
  );

  // Initialize dual HTMLAudioElement pool
  useEffect(() => {
    const a1 = new Audio();
    const a2 = new Audio();
    a1.preload = 'auto';
    a2.preload = 'auto';
    primaryAudioRef.current = a1;
    preloadAudioRef.current = a2;

    const cleanup1 = attachAudioListeners(a1);
    const cleanup2 = attachAudioListeners(a2);

    return () => {
      a1.pause();
      a2.pause();
      cleanup1();
      cleanup2();
    };
  }, [attachAudioListeners]);

  const playAyahInternal = useCallback(
    (ayah: WarshAyah, targetReciter: WarshReciter) => {
      const targetUrl = buildAyahAudioUrl(targetReciter, ayah.hs, ayah.ha);
      setAudioError(null);
      setActiveAyahId(ayah.id);
      setActiveSurahNumber(ayah.s);
      setCurrentTime(0);

      // Check if preloaded buffer already has this exact ayah ready!
      if (preloadAudioRef.current && preloadedUrlRef.current === targetUrl) {
        primaryAudioRef.current?.pause();
        const oldPrimary = primaryAudioRef.current;
        const readyAudio = preloadAudioRef.current;
        primaryAudioRef.current = readyAudio;
        preloadAudioRef.current = oldPrimary;
        preloadedUrlRef.current = '';

        readyAudio.currentTime = 0;
        readyAudio.playbackRate = playbackRateRef.current;
        setDuration(readyAudio.duration || 0);
        readyAudio
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsBuffering(false);
          })
          .catch(() => {
            setIsPlaying(false);
            setIsBuffering(false);
          });
        preloadNextAyahs(ayah.id, targetReciter);
        return;
      }

      const audio = primaryAudioRef.current;
      if (!audio) return;
      setIsBuffering(true);
      audio.src = targetUrl;
      audio.playbackRate = playbackRateRef.current;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch((err) => {
          console.error('Audio play failed:', err);
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError('تعذر تشغيل التلاوة الصوتية. تأكد من الاتصال بالإنترنت أو جرّب قارئاً آخر.');
        });

      preloadNextAyahs(ayah.id, targetReciter);
    },
    [preloadNextAyahs]
  );

  const playSurahInternal = useCallback(
    (surahNumber: number, targetReciter: WarshReciter, targetAyah?: WarshAyah) => {
      const audio = primaryAudioRef.current;
      if (!audio) return;
      const url = buildSurahAudioUrl(targetReciter, surahNumber);
      setAudioError(null);
      setActiveSurahNumber(surahNumber);

      // Calculate seek ratio if user tapped a specific ayah inside this Surah
      const surahAyahs = bySurahRef.current.get(surahNumber) ?? [];
      const timeline = buildSurahTimeline(surahAyahs);
      let seekRatio: number | null = null;
      if (targetAyah) {
        setActiveAyahId(targetAyah.id);
        const seg = timeline.find((t) => t.ayah.id === targetAyah.id);
        if (seg) seekRatio = seg.startRatio;
      } else if (surahAyahs.length > 0) {
        setActiveAyahId(surahAyahs[0].id);
      }

      // If same Surah is already loaded, seek instantaneously without reloading MP3!
      if (audio.src === url && audio.duration > 0) {
        if (seekRatio !== null) {
          const basmalaOffset = surahNumber === 9 ? 0 : Math.min(4.2, audio.duration * 0.08);
          audio.currentTime = basmalaOffset + seekRatio * Math.max(1, audio.duration - basmalaOffset);
        } else {
          audio.currentTime = 0;
        }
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

      pendingSeekRatioRef.current = seekRatio;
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
          console.error('Surah audio play failed:', err);
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError('تعذر تشغيل تلاوة السورة. يرجى المحاولة مرة أخرى أو اختيار قارئ آخر.');
        });
    },
    []
  );

  // Update MediaSession metadata for mobile lock-screen controls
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
      preloadedUrlRef.current = '';
      setReciterState(nextReciter);
      setAudioError(null);
      if (isPlaying) {
        const currentTarget =
          hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
        if (nextReciter.mode === 'ayah') {
          if (currentTarget) playAyahInternal(currentTarget, nextReciter);
        } else {
          const surahNo = currentTarget?.s ?? activeSurahNumber;
          playSurahInternal(surahNo, nextReciter, currentTarget);
        }
      }
    },
    [isPlaying, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]
  );

  const togglePlay = useCallback(() => {
    const audio = primaryAudioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      return;
    }
    if (audio.src && audio.currentTime > 0 && !audio.ended) {
      audio.play().catch(() => setIsPlaying(false));
      return;
    }
    const target = hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
    if (reciter.mode === 'ayah') {
      if (target) playAyahInternal(target, reciter);
    } else {
      const surahNo = target?.s ?? activeSurahNumber;
      playSurahInternal(surahNo, reciter, target);
    }
  }, [isPlaying, reciter, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]);

  const playFromAyah = useCallback(
    (ayah: WarshAyah) => {
      if (reciter.mode === 'ayah') {
        playAyahInternal(ayah, reciter);
      } else {
        playSurahInternal(ayah.s, reciter, ayah);
      }
    },
    [reciter, playAyahInternal, playSurahInternal]
  );

  const playSurah = useCallback(
    (surahNumber: number) => {
      if (reciter.mode === 'surah') {
        playSurahInternal(surahNumber, reciter);
      } else {
        const firstInSurah =
          hizbAyahs.find((a) => a.s === surahNumber) ??
          (bySurahRef.current.get(surahNumber) ?? [])[0] ??
          hizbAyahs[0];
        if (firstInSurah) playAyahInternal(firstInSurah, reciter);
      }
    },
    [reciter, hizbAyahs, playSurahInternal, playAyahInternal]
  );

  const nextTrack = useCallback(() => {
    if (reciter.mode === 'ayah') {
      const idx = hizbAyahs.findIndex((a) => a.id === activeAyahId);
      if (idx >= 0 && idx + 1 < hizbAyahs.length) {
        playAyahInternal(hizbAyahs[idx + 1], reciter);
      } else if (hizbAyahs.length > 0 && idx === -1) {
        playAyahInternal(hizbAyahs[0], reciter);
      }
    } else {
      const nextSurah = Math.min(114, activeSurahNumber + 1);
      playSurahInternal(nextSurah, reciter);
    }
  }, [reciter, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]);

  const prevTrack = useCallback(() => {
    if (reciter.mode === 'ayah') {
      const idx = hizbAyahs.findIndex((a) => a.id === activeAyahId);
      if (idx > 0) {
        playAyahInternal(hizbAyahs[idx - 1], reciter);
      }
    } else {
      const prevSurah = Math.max(1, activeSurahNumber - 1);
      playSurahInternal(prevSurah, reciter);
    }
  }, [reciter, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]);

  const seekTo = useCallback((seconds: number) => {
    const audio = primaryAudioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const cyclePlaybackRate = useCallback(() => {
    const rates = [0.75, 1, 1.25, 1.5];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
    if (primaryAudioRef.current) {
      primaryAudioRef.current.playbackRate = nextRate;
    }
  }, [playbackRate]);

  const stopAudio = useCallback(() => {
    primaryAudioRef.current?.pause();
    preloadAudioRef.current?.pause();
    if (primaryAudioRef.current) primaryAudioRef.current.currentTime = 0;
    setIsPlaying(false);
    setActiveAyahId(null);
  }, []);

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
    activeAyahId,
    activeSurahNumber,
    currentTime,
    duration,
    progressPercent,
    hizbAyahIndex,
    hizbAyahTotal: hizbAyahs.length,
    playbackRate,
    repeatAyah,
    setRepeatAyah,
    audioError,
    togglePlay,
    playFromAyah,
    playSurah,
    nextTrack,
    prevTrack,
    seekTo,
    cyclePlaybackRate,
    stopAudio
  };
}
