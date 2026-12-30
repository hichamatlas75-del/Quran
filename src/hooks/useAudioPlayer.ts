import { useState, useRef, useEffect, useCallback } from 'react';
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

export function useAudioPlayer(
  hizbAyahs: WarshAyah[],
  currentHizb: number,
  onNextHizb?: () => void
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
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

  // Refs for fresh state inside HTMLAudioElement event handlers
  const hizbAyahsRef = useRef(hizbAyahs);
  const activeAyahIdRef = useRef(activeAyahId);
  const reciterRef = useRef(reciter);
  const repeatAyahRef = useRef(repeatAyah);
  const onNextHizbRef = useRef(onNextHizb);

  hizbAyahsRef.current = hizbAyahs;
  activeAyahIdRef.current = activeAyahId;
  reciterRef.current = reciter;
  repeatAyahRef.current = repeatAyah;
  onNextHizbRef.current = onNextHizb;

  // Keep activeSurahNumber synced to current Hizb's first surah when not playing
  useEffect(() => {
    if (!isPlaying && hizbAyahs.length > 0) {
      setActiveSurahNumber(hizbAyahs[0].s);
    }
  }, [currentHizb, hizbAyahs, isPlaying]);

  const playAyahInternal = useCallback((ayah: WarshAyah, targetReciter: WarshReciter) => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);
    setActiveAyahId(ayah.id);
    setActiveSurahNumber(ayah.s);
    setIsBuffering(true);
    audio.src = buildAyahAudioUrl(targetReciter, ayah.hs, ayah.ha);
    audio.playbackRate = playbackRate;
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
  }, [playbackRate]);

  const playSurahInternal = useCallback((surahNumber: number, targetReciter: WarshReciter) => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);
    setActiveAyahId(null);
    setActiveSurahNumber(surahNumber);
    setIsBuffering(true);
    audio.src = buildSurahAudioUrl(targetReciter, surahNumber);
    audio.playbackRate = playbackRate;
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
  }, [playbackRate]);

  // Initialize singleton HTMLAudioElement
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleWaiting = () => setIsBuffering(true);
    const handlePlaying = () => {
      setIsBuffering(false);
      setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setIsBuffering(false);
      setIsPlaying(false);
      setAudioError('تعذر تحميل الملف الصوتي حالياً. جرّب قارئاً آخر أو أعد المحاولة.');
    };

    const handleEnded = () => {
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
          playAyahInternal(nextAyah, currentReciter);
        } else {
          setIsPlaying(false);
          setActiveAyahId(null);
        }
      } else {
        // Surah mode: repeat or stop cleanly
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
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [playAyahInternal]);

  // Update MediaSession metadata for mobile lock-screen controls
  useEffect(() => {
    if ('mediaSession' in navigator) {
      const surah = WARSH_SURAHS[activeSurahNumber - 1];
      navigator.mediaSession.metadata = new MediaMetadata({
        title:
          reciter.mode === 'ayah' && activeAyahId
            ? `الحزب ${currentHizb} — سورة ${surah?.nameAr ?? ''}`
            : `سورة ${surah?.nameAr ?? ''}`,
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
      setAudioError(null);
      if (isPlaying) {
        if (nextReciter.mode === 'ayah') {
          const target =
            hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
          if (target) playAyahInternal(target, nextReciter);
        } else {
          const surahNo =
            hizbAyahs.find((a) => a.id === activeAyahId)?.s ??
            hizbAyahs[0]?.s ??
            activeSurahNumber;
          playSurahInternal(surahNo, nextReciter);
        }
      }
    },
    [isPlaying, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      return;
    }
    if (audio.src && audio.currentTime > 0 && !audio.ended) {
      audio.play().catch(() => setIsPlaying(false));
      return;
    }
    if (reciter.mode === 'ayah') {
      const target = hizbAyahs.find((a) => a.id === activeAyahId) ?? hizbAyahs[0];
      if (target) playAyahInternal(target, reciter);
    } else {
      const surahNo = hizbAyahs[0]?.s ?? activeSurahNumber;
      playSurahInternal(surahNo, reciter);
    }
  }, [isPlaying, reciter, hizbAyahs, activeAyahId, activeSurahNumber, playAyahInternal, playSurahInternal]);

  const playFromAyah = useCallback(
    (ayah: WarshAyah) => {
      if (reciter.mode === 'ayah') {
        playAyahInternal(ayah, reciter);
      } else {
        // If user clicked a specific ayah while on a full-surah reciter, play that ayah's Surah
        playSurahInternal(ayah.s, reciter);
      }
    },
    [reciter, playAyahInternal, playSurahInternal]
  );

  const playSurah = useCallback(
    (surahNumber: number) => {
      if (reciter.mode === 'surah') {
        playSurahInternal(surahNumber, reciter);
      } else {
        const firstInSurah = hizbAyahs.find((a) => a.s === surahNumber) ?? hizbAyahs[0];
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
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const cyclePlaybackRate = useCallback(() => {
    const rates = [0.75, 1, 1.25, 1.5];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  }, [playbackRate]);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setActiveAyahId(null);
  }, []);

  return {
    reciter,
    setReciter,
    isPlaying,
    isBuffering,
    activeAyahId,
    activeSurahNumber,
    currentTime,
    duration,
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
