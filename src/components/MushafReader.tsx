import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  CheckCircle2,
  Sparkles,
  LayoutGrid,
  X,
  Image as ImageIcon,
  Flame,
  ChevronsDown
} from 'lucide-react';
import type { WarshAyah, ReaderSettings, WarshReciter } from '../types/quran';
import { WARSH_HIZBS, WARSH_SURAHS, THUMN_LABELS } from '../data/warshMeta';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { AyahImageModal } from './AyahImageModal';
import {
  AyahRosette,
  SurahHeaderBanner,
  ZelligeCorner,
  RubStarIcon,
  toArabicDigits
} from './Ornaments';

interface MushafReaderProps {
  currentHizb: number;
  ayahs: WarshAyah[];
  bySurah: Map<number, WarshAyah[]>;
  loading: boolean;
  error: string | null;
  settings: ReaderSettings;
  activeAyahId: number | null;
  isPlaying: boolean;
  reciter: WarshReciter;
  bookmarkSet: Set<number>;
  savedRegularAyahId?: number;
  savedRegularHizb?: number;
  savedChallengeAyahId?: number;
  savedChallengeHizb?: number;
  isHizbCompleted: boolean;
  isSuggestedToday: boolean;
  chromeVisible: boolean;
  targetAyah: { ayahId: number; nonce: number } | null;
  onClearTargetAyah: () => void;
  onToggleChrome: () => void;
  onHideChrome: () => void;
  onChromeInteraction?: () => void;
  onChangeHizb: (hizb: number) => void;
  onJumpToRegularResume: () => void;
  onJumpToChallengeResume: () => void;
  onOpenHizbGrid: () => void;
  onPlayAyah: (ayah: WarshAyah) => void;
  onTogglePlay: () => void;
  onToggleBookmark: (ayah: WarshAyah) => void;
  onSaveRegularResumeAyah: (ayah: WarshAyah) => void;
  onSaveChallengeResumeAyah: (ayah: WarshAyah) => void;
  onToggleHizbComplete: (hizb: number) => void;
}

export const MushafReader: React.FC<MushafReaderProps> = ({
  currentHizb,
  ayahs,
  bySurah,
  loading,
  error,
  settings,
  activeAyahId,
  isPlaying,
  reciter,
  bookmarkSet,
  savedRegularAyahId,
  savedRegularHizb,
  savedChallengeAyahId,
  savedChallengeHizb,
  isHizbCompleted,
  isSuggestedToday,
  chromeVisible,
  targetAyah,
  onClearTargetAyah,
  onToggleChrome,
  onHideChrome,
  onChromeInteraction,
  onChangeHizb,
  onJumpToRegularResume,
  onJumpToChallengeResume,
  onOpenHizbGrid,
  onPlayAyah,
  onTogglePlay,
  onToggleBookmark,
  onSaveRegularResumeAyah,
  onSaveChallengeResumeAyah,
  onToggleHizbComplete
}) => {
  const hizbMeta = WARSH_HIZBS[currentHizb - 1];
  const [selectedThumn, setSelectedThumn] = useState<number>(1);
  const [selectedAyah, setSelectedAyah] = useState<WarshAyah | null>(null);
  const [highlightedAyahId, setHighlightedAyahId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [justSavedKind, setJustSavedKind] = useState<'challenge' | 'regular' | null>(null);
  const [imageModalAyah, setImageModalAyah] = useState<WarshAyah | null>(null);
  const [swipeFeedback, setSwipeFeedback] = useState<string | null>(null);
  const [showOnboardingHint, setShowOnboardingHint] = useState<boolean>(true);
  const ayahRefs = useRef<Map<number, HTMLElement>>(new Map());
  const thumnRefs = useRef<Map<number, HTMLElement>>(new Map());
  const touchStartRef = useRef<{ x: number; y: number; ts: number } | null>(null);

  const autoScroll = useAutoScroll({
    fontSizeRem: settings.fontSizeRem,
    shouldPause: isPlaying || Boolean(selectedAyah) || Boolean(imageModalAyah),
    resetKey: currentHizb
  });

  // Gentle 4-second auto-fading hint once per session so user immediately knows screen-tap reveals menus
  useEffect(() => {
    const timer = setTimeout(() => setShowOnboardingHint(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!swipeFeedback) return;
    const t = window.setTimeout(() => setSwipeFeedback(null), 1500);
    return () => window.clearTimeout(t);
  }, [swipeFeedback]);

  useEffect(() => {
    if (!highlightedAyahId) return;
    const t = window.setTimeout(() => setHighlightedAyahId(null), 6500);
    return () => window.clearTimeout(t);
  }, [highlightedAyahId]);

  // Reset selected thumn & verse popup when changing hizb
  useEffect(() => {
    setSelectedThumn(1);
    setSelectedAyah(null);
  }, [currentHizb]);

  // Resilient scroll-to-ayah for search results, bookmarks, and resume ribbons
  // Handles mobile virtual keyboard dismissal, modal focus restoration, and multi-line RTL spans
  useEffect(() => {
    if (!targetAyah || ayahs.length === 0) return;
    const { ayahId } = targetAyah;
    const found = ayahs.find((a) => a.id === ayahId);
    if (!found) return; // Wait until the target Hizb's ayahs are rendered

    setSelectedThumn(found.ti);
    setHighlightedAyahId(ayahId);

    let cancelled = false;
    let userInteracted = false;
    const markUserInteracted = () => {
      userInteracted = true;
    };
    window.addEventListener('touchstart', markUserInteracted, { passive: true, once: true });
    window.addEventListener('wheel', markUserInteracted, { passive: true, once: true });

    const scrollToTarget = (forceInstant: boolean) => {
      if (cancelled || userInteracted) return;
      const el =
        ayahRefs.current.get(ayahId) ??
        (document.querySelector(`[data-ayah-id="${ayahId}"]`) as HTMLElement | null);
      if (!el) return;

      // Use first line rect for wrapped inline RTL spans so the start of the verse is centered
      const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
      const desiredTop = window.innerHeight * 0.36;
      const delta = rect.top - desiredTop;
      const nextTop = Math.max(0, window.scrollY + delta);

      // Avoid long smooth scrolls (> 1.2 screens) that mobile keyboard resize can abort mid-flight
      const useInstant = forceInstant || Math.abs(delta) > window.innerHeight * 1.2;
      window.scrollTo({
        top: nextTop,
        behavior: useInstant ? 'auto' : 'smooth'
      });
    };

    const timers: number[] = [];
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        scrollToTarget(false);
      });
      timers.push(raf2);
    });

    // Re-verify after mobile soft keyboard / modal top-layer finishes collapsing
    const t1 = window.setTimeout(() => {
      if (cancelled || userInteracted) return;
      const el =
        ayahRefs.current.get(ayahId) ??
        (document.querySelector(`[data-ayah-id="${ayahId}"]`) as HTMLElement | null);
      if (!el) return;
      const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
      if (rect.top < 48 || rect.top > window.innerHeight * 0.72) {
        scrollToTarget(true);
      }
    }, 180);

    const t2 = window.setTimeout(() => {
      if (cancelled || userInteracted) return;
      const el =
        ayahRefs.current.get(ayahId) ??
        (document.querySelector(`[data-ayah-id="${ayahId}"]`) as HTMLElement | null);
      if (!el) return;
      const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
      if (rect.top < 48 || rect.top > window.innerHeight * 0.72) {
        scrollToTarget(true);
      }
      onClearTargetAyah();
    }, 420);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      timers.forEach((id) => window.cancelAnimationFrame(id));
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('touchstart', markUserInteracted);
      window.removeEventListener('wheel', markUserInteracted);
    };
  }, [targetAyah, ayahs, onClearTargetAyah]);

  // Smart non-jitter auto-scroll when synchronized audio advances
  useEffect(() => {
    if (!activeAyahId || !settings.autoScrollAudio) return;
    const el = ayahRefs.current.get(activeAyahId);
    if (el) {
      const rect = el.getBoundingClientRect();
      const topSafe = chromeVisible ? 140 : 48;
      const bottomSafe = window.innerHeight - 90;
      if (rect.top < topSafe || rect.bottom > bottomSafe) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    const found = ayahs.find((a) => a.id === activeAyahId);
    if (found) setSelectedThumn(found.ti);
  }, [activeAyahId, settings.autoScrollAudio, ayahs, chromeVisible]);

  const surahNamesLabel = useMemo(() => {
    return hizbMeta.surahs
      .map((s) => WARSH_SURAHS[s - 1]?.nameAr)
      .filter(Boolean)
      .join(' • ');
  }, [hizbMeta]);

  const segments = useMemo(() => {
    const out: {
      surahNo: number;
      showHeader: boolean;
      showBasmala: boolean;
      ayahs: WarshAyah[];
    }[] = [];

    for (const a of ayahs) {
      const last = out[out.length - 1];
      if (!last || last.surahNo !== a.s) {
        const startsAtFirst = a.a === 1;
        out.push({
          surahNo: a.s,
          showHeader: startsAtFirst,
          showBasmala: startsAtFirst && a.s !== 9,
          ayahs: [a]
        });
      } else {
        last.ayahs.push(a);
      }
    }
    return out;
  }, [ayahs]);

  const jumpToThumn = (thumnInHizb: number) => {
    setSelectedThumn(thumnInHizb);
    const thumnMeta = hizbMeta.thumns[thumnInHizb - 1];
    if (!thumnMeta) return;
    const el = thumnRefs.current.get(thumnInHizb) ?? ayahRefs.current.get(thumnMeta.startAyahId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    onHideChrome();
  };

  // Tapping an ayah NEVER triggers audio automatically! Opens choice menu: Play, Challenge Ribbon, or Regular Ribbon
  const handleAyahTap = (e: React.MouseEvent, ayah: WarshAyah) => {
    e.stopPropagation();
    setShowOnboardingHint(false);
    setSelectedThumn(ayah.ti);
    setJustSavedKind(null);
    setSelectedAyah((prev) => (prev?.id === ayah.id ? null : ayah));
  };

  // Tapping empty space on the Mushaf page closes any open verse popup first, else toggles Header + Audio button!
  const handleSurfaceTap = () => {
    setShowOnboardingHint(false);
    if (selectedAyah) {
      setSelectedAyah(null);
      return;
    }
    onToggleChrome();
  };

  // Natural RTL Mushaf horizontal swipe to turn Hizbs (swipe right -> Next Hizb, swipe left -> Prev Hizb)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, ts: Date.now() };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const elapsed = Date.now() - start.ts;
    if (elapsed > 650) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    // Require clear horizontal intent (prevents accidental triggers during vertical reading scroll)
    if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 1.8) return;

    if (dx > 0 && currentHizb < 60) {
      const next = currentHizb + 1;
      onChangeHizb(next);
      setSwipeFeedback(`الحزب ${toArabicDigits(next)} ←`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (dx < 0 && currentHizb > 1) {
      const prev = currentHizb - 1;
      onChangeHizb(prev);
      setSwipeFeedback(`→ الحزب ${toArabicDigits(prev)}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveChallengeRibbon = (ayah: WarshAyah) => {
    onSaveChallengeResumeAyah(ayah);
    setJustSavedKind('challenge');
    window.setTimeout(() => {
      setJustSavedKind(null);
      setSelectedAyah(null);
    }, 1050);
  };

  const handleSaveRegularRibbon = (ayah: WarshAyah) => {
    onSaveRegularResumeAyah(ayah);
    setJustSavedKind('regular');
    window.setTimeout(() => {
      setJustSavedKind(null);
      setSelectedAyah(null);
    }, 1050);
  };

  const handlePlaySelected = (ayah: WarshAyah) => {
    if (isPlaying && activeAyahId === ayah.id) {
      onTogglePlay();
    } else {
      onPlayAyah(ayah);
    }
    setSelectedAyah(null);
  };

  const handleCopyAyah = async (ayah: WarshAyah) => {
    const surahName = WARSH_SURAHS[ayah.s - 1]?.nameAr ?? '';
    const copyText = `﴿${ayah.txt}﴾ [سورة ${surahName} — آية ${toArabicDigits(ayah.a)} | رواية ورش عن نافع]`;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopiedId(ayah.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleOpenImageModal = (ayah: WarshAyah) => {
    setSelectedAyah(null);
    setImageModalAyah(ayah);
  };

  const readingFontStyle = {
    '--mushaf-fs': `${settings.fontSizeRem}rem`
  } as React.CSSProperties;

  return (
    <div className="space-y-3">
      {/* Gentle 4s auto-fading hint so first-time readers know tap-screen = menu, tap-verse = Play/Save */}
      {showOnboardingHint && !chromeVisible && !selectedAyah && (
        <div
          className="fixed top-3 inset-x-0 z-30 flex justify-center px-4 pointer-events-none"
          aria-live="polite"
        >
          <span className="px-3.5 py-1.5 rounded-full bg-[#0B4232]/90 text-[#FFF8EA] border border-[#D4A843]/70 text-[0.72rem] font-bold shadow-lg backdrop-blur-md">
            المس الصفحة لإظهار القائمة • اسحب يميناً أو يساراً لتغيير الحزب
          </span>
        </div>
      )}

      {/* Brief floating feedback pill on horizontal Hizb swipe */}
      {swipeFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-14 inset-x-0 z-40 flex justify-center pointer-events-none"
        >
          <span className="px-4 py-1.5 rounded-full bg-[#0B4232]/95 text-[#F4D992] border border-[#D4A843]/80 text-sm font-extrabold shadow-xl backdrop-blur-md">
            {swipeFeedback}
          </span>
        </div>
      )}

      {/* OVERLAY HIZB & 8-THUMN BAR (Appears ONLY when user taps screen to reveal chrome — never shifts Quran text!) */}
      <div
        aria-hidden={!chromeVisible}
        onClick={(e) => e.stopPropagation()}
        onPointerDownCapture={() => onChromeInteraction?.()}
        style={{ top: 'calc(var(--header-h, 72px) + 8px)' }}
        className={`fixed inset-x-0 z-30 px-2 sm:px-5 transition-all duration-300 ease-out ${
          chromeVisible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-6xl mx-auto rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-ornate)] shadow-xl overflow-hidden">
          {/* Compact Emerald-Gold Hizb Strip */}
          <div className="bg-gradient-to-l from-[#0B4232] via-[#0F523E] to-[#083024] text-[#FFF8EA] px-3 sm:px-5 py-2.5 border-b border-[#D4A843]/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#D4A843]/18 border border-[#E7C26B]/60 flex flex-col items-center justify-center text-[#F4D992] shrink-0">
                  <span className="font-amiri text-base font-bold leading-none">
                    {toArabicDigits(currentHizb)}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-amiri text-base sm:text-lg font-bold text-white leading-tight">
                      الحزب {toArabicDigits(currentHizb)} من 60
                    </span>
                    <span className="text-[0.68rem] font-bold px-2 py-0.5 rounded-full bg-white/12 text-[#F4D992]">
                      الجزء {toArabicDigits(hizbMeta.juz)}
                    </span>
                    {isSuggestedToday && !isHizbCompleted && (
                      <span className="inline-flex items-center gap-0.5 text-[0.66rem] font-bold px-2 py-0.5 rounded-full bg-[#D4A843] text-[#07291F]">
                        <Sparkles className="w-3 h-3" />
                        ورد اليوم
                      </span>
                    )}
                  </div>
                  <p className="text-[0.7rem] text-[#E5DFD0]/90 truncate">{surahNamesLabel}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {savedChallengeAyahId && (
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToChallengeResume();
                      onHideChrome();
                    }}
                    aria-label={`العودة إلى آخر موضع في التحدي (الحزب ${savedChallengeHizb ?? currentHizb})`}
                    title="آخر موضع في تحدي 60 حزباً"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#D4A843]/22 hover:bg-[#D4A843]/35 border border-[#E7C26B]/70 text-[0.72rem] font-extrabold text-[#F4D992] cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      التحدي ({toArabicDigits(savedChallengeHizb ?? currentHizb)})
                    </span>
                  </button>
                )}

                {savedRegularAyahId && (
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToRegularResume();
                      onHideChrome();
                    }}
                    aria-label={`العودة إلى آخر موضع في القراءة العادية (الحزب ${savedRegularHizb ?? currentHizb})`}
                    title="آخر موضع في القراءة العادية"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/14 hover:bg-white/22 border border-emerald-300/50 text-[0.72rem] font-bold text-emerald-100 cursor-pointer"
                  >
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      قراءتي ({toArabicDigits(savedRegularHizb ?? currentHizb)})
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (autoScroll.isActive) {
                      autoScroll.stop();
                    } else {
                      autoScroll.start();
                      onHideChrome();
                    }
                  }}
                  aria-pressed={autoScroll.isActive}
                  aria-label="التمرير التلقائي للقراءة دون لمس الشاشة"
                  title="تمرير تلقائي للقراءة دون صوت"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    autoScroll.isActive
                      ? 'bg-[#D4A843] border-[#D4A843] text-[#07291F]'
                      : 'bg-white/10 hover:bg-white/18 border-[#E7C26B]/50 text-[#FFF8EA]'
                  }`}
                >
                  <ChevronsDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {autoScroll.isActive ? 'إيقاف التمرير' : 'تمرير تلقائي'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleHizbComplete(currentHizb)}
                  aria-pressed={isHizbCompleted}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    isHizbCompleted
                      ? 'bg-emerald-500/30 border-emerald-300/70 text-emerald-100'
                      : 'bg-white/10 hover:bg-white/18 border-[#E7C26B]/50 text-[#FFF8EA]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isHizbCompleted ? 'مُنجَز ✓' : 'أتممته'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenHizbGrid}
                  aria-label="فهرس الأحزاب الستين"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Swipeable 8-Thumn Strip + Prev/Next Hizb */}
          <div className="px-3 sm:px-5 py-2 bg-[var(--bg-subtle)]/70 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.7rem] font-bold text-[var(--emerald-deep)] flex items-center gap-1">
                <RubStarIcon className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
                الأثمان الثمانية
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (currentHizb > 1) {
                      onChangeHizb(currentHizb - 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={currentHizb <= 1}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[0.7rem] font-bold text-[var(--ink-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>الحزب السابق</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (currentHizb < 60) {
                      onChangeHizb(currentHizb + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={currentHizb >= 60}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[0.7rem] font-bold text-[var(--ink-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <span>الحزب التالي</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-1.5 pb-0.5 sm:grid sm:grid-cols-8 sm:overflow-visible">
              {hizbMeta.thumns.map((thumn) => {
                const lbl = THUMN_LABELS[thumn.thumnInHizb];
                const isActive = selectedThumn === thumn.thumnInHizb;
                return (
                  <button
                    key={thumn.thumnId}
                    type="button"
                    onClick={() => jumpToThumn(thumn.thumnInHizb)}
                    className={`snap-start shrink-0 min-w-[4.8rem] sm:min-w-0 px-2 py-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[var(--gold-bright)]'
                        : lbl.isQuarter
                          ? 'bg-[var(--gold-soft)]/85 text-[var(--ink-primary)] border-[var(--border-ornate)]'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <span className="block text-[0.68rem] font-extrabold leading-tight">
                      {lbl.isQuarter ? '۞ ' : ''}
                      {lbl.short}
                    </span>
                    <span
                      className={`block text-[0.62rem] truncate mt-0.5 font-warsh ${
                        isActive ? 'text-[#F4D992]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {thumn.preview}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PURE UNOBSTRUCTED MOROCCAN MUSHAF READING CANVAS */}
      <article
        onClick={handleSurfaceTap}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mushaf-page relative rounded-2xl sm:rounded-3xl px-3.5 py-4 sm:px-10 sm:py-9 md:px-14 md:py-11 overflow-hidden min-h-[calc(100svh-1.5rem)]"
      >
        {/* Subtle Moroccan Zellige Corner Ornaments */}
        <ZelligeCorner className="w-7 h-7 sm:w-14 sm:h-14 text-[var(--gold-primary)] absolute top-1.5 start-1.5 sm:top-2 sm:start-2 pointer-events-none opacity-75 sm:opacity-100" />
        <ZelligeCorner className="w-7 h-7 sm:w-14 sm:h-14 text-[var(--gold-primary)] absolute top-1.5 end-1.5 sm:top-2 sm:end-2 -scale-x-100 pointer-events-none opacity-75 sm:opacity-100" />
        <ZelligeCorner className="w-7 h-7 sm:w-14 sm:h-14 text-[var(--gold-primary)] absolute bottom-1.5 start-1.5 sm:bottom-2 sm:start-2 -scale-y-100 pointer-events-none opacity-75 sm:opacity-100" />
        <ZelligeCorner className="w-7 h-7 sm:w-14 sm:h-14 text-[var(--gold-primary)] absolute bottom-1.5 end-1.5 sm:bottom-2 sm:end-2 -scale-x-100 -scale-y-100 pointer-events-none opacity-75 sm:opacity-100" />

        {/* Subtle Printed-Mushaf Running Header (blends cleanly into the parchment) */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[var(--border-ornate)]/55 text-[0.72rem] sm:text-xs font-bold text-[var(--ink-muted)] px-5 sm:px-8">
          <span className="truncate">
            الحزب {toArabicDigits(currentHizb)} • الجزء {toArabicDigits(hizbMeta.juz)}
          </span>
          <span className="truncate text-[var(--emerald-deep)] font-amiri text-sm sm:text-base">
            {surahNamesLabel}
          </span>
          <span className="shrink-0">
            ص {toArabicDigits(hizbMeta.startPage)}–{toArabicDigits(hizbMeta.endPage)}
          </span>
        </div>

        {loading && (
          <div className="py-24 text-center space-y-3">
            <RubStarIcon className="w-12 h-12 mx-auto text-[var(--gold-primary)] animate-spin" />
            <p className="font-amiri text-xl text-[var(--emerald-deep)]">جارٍ فتح المصحف الشريف برواية ورش...</p>
          </div>
        )}

        {error && !loading && (
          <div role="alert" className="py-16 text-center space-y-2 text-red-700 dark:text-red-300">
            <p className="font-bold">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="relative z-10 max-w-4xl mx-auto">
            {segments.map((seg, segIdx) => {
              const surahMeta = WARSH_SURAHS[seg.surahNo - 1];
              return (
                <div key={`${seg.surahNo}-${segIdx}`} className="mb-6 sm:mb-8 last:mb-0">
                  {seg.showHeader && surahMeta && (
                    <SurahHeaderBanner surah={surahMeta} showBasmala={seg.showBasmala} />
                  )}

                  {!seg.showHeader && segIdx === 0 && surahMeta && (
                    <div className="mb-3.5 text-center">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full bg-[var(--gold-soft)] border border-[var(--border-ornate)] font-amiri text-sm sm:text-base font-bold text-[var(--emerald-deep)]">
                        <RubStarIcon className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
                        تتمة سُورَةِ {surahMeta.nameAr}
                      </span>
                    </div>
                  )}

                  {/* MODE 1: Flowing Traditional Moroccan Mushaf Page */}
                  {settings.readingMode === 'mushaf' ? (
                    <div
                      className="font-warsh warsh-reading-text text-[var(--ink-primary)] text-right sm:text-justify"
                      style={readingFontStyle}
                    >
                      {seg.ayahs.map((ayah, idxInSeg) => {
                        const prevAyah = idxInSeg > 0 ? seg.ayahs[idxInSeg - 1] : null;
                        const isThumnStart =
                          ayah.id === hizbMeta.thumns[ayah.ti - 1]?.startAyahId &&
                          (!prevAyah || prevAyah.ti !== ayah.ti);
                        const thumnInfo = THUMN_LABELS[ayah.ti];
                        const isActiveAudio = activeAyahId === ayah.id && isPlaying;
                        const isSelected = selectedAyah?.id === ayah.id;
                        const isHighlighted = highlightedAyahId === ayah.id;
                        const isChallengeMark = savedChallengeAyahId === ayah.id;
                        const isRegularMark = savedRegularAyahId === ayah.id;
                        const isBookmarked = bookmarkSet.has(ayah.id);

                        return (
                          <React.Fragment key={ayah.id}>
                            {settings.showThumnMarkers && isThumnStart && (
                              <span
                                ref={(node) => {
                                  if (node) thumnRefs.current.set(ayah.ti, node);
                                  else thumnRefs.current.delete(ayah.ti);
                                }}
                                className={`inline-flex items-center gap-1 align-middle me-1.5 px-2 py-0.5 rounded-lg text-[0.68rem] sm:text-[0.72rem] font-sans font-extrabold border select-none ${
                                  thumnInfo.isQuarter
                                    ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[#D4A843]/70'
                                    : 'bg-[var(--gold-soft)] text-[var(--gold-primary)] border-[var(--border-ornate)]'
                                }`}
                                style={{ lineHeight: 1.3 }}
                              >
                                ۞ {thumnInfo.short}
                              </span>
                            )}

                            <span
                              data-ayah-id={ayah.id}
                              ref={(node) => {
                                if (node) ayahRefs.current.set(ayah.id, node);
                                else ayahRefs.current.delete(ayah.id);
                              }}
                              onClick={(e) => handleAyahTap(e, ayah)}
                              className={`ayah-inline ${
                                isActiveAudio
                                  ? 'ayah-inline-active'
                                  : isHighlighted
                                    ? 'ayah-inline-target'
                                    : isSelected
                                      ? 'bg-[var(--gold-soft)] ring-1 ring-[var(--gold-primary)]/60'
                                      : ''
                              } ${isChallengeMark || isRegularMark || isBookmarked ? 'ayah-inline-bookmarked' : ''}`}
                            >
                              {isChallengeMark && (
                                <span
                                  className="inline-flex items-center align-middle me-1 px-1.5 py-0.5 rounded bg-[#D4A843] text-[#07291F] font-sans text-[0.6rem] font-extrabold select-none"
                                  title="آخر موضع محفوظ في تحدي 60 حزباً"
                                >
                                  موضع التحدي
                                </span>
                              )}
                              {isRegularMark && (
                                <span
                                  className="inline-flex items-center align-middle me-1 px-1.5 py-0.5 rounded bg-[var(--emerald-deep)] text-[#F4D992] font-sans text-[0.6rem] font-bold select-none"
                                  title="آخر موضع محفوظ في القراءة العادية"
                                >
                                  القراءة العادية
                                </span>
                              )}
                              {ayah.txt}
                              {ayah.sj === 1 && (
                                <span
                                  className="inline-block mx-1 px-1.5 py-0.5 rounded bg-[var(--emerald-soft)] text-[var(--emerald-deep)] font-sans text-[0.65rem] font-bold align-middle"
                                  title="موضع سجدة تلاوة برواية ورش"
                                >
                                  ۩ سجدة
                                </span>
                              )}
                              <AyahRosette number={ayah.a} active={isActiveAudio || isSelected || isHighlighted} />
                            </span>{' '}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ) : (
                    /* MODE 2: Verse-by-Verse View (never auto-plays on tap — explicit Play & Separate Ribbon Save buttons!) */
                    <div className="space-y-2.5 sm:space-y-3">
                      {seg.ayahs.map((ayah) => {
                        const isThumnStart =
                          ayah.id === hizbMeta.thumns[ayah.ti - 1]?.startAyahId;
                        const thumnInfo = THUMN_LABELS[ayah.ti];
                        const isActiveAudio = activeAyahId === ayah.id && isPlaying;
                        const isHighlighted = highlightedAyahId === ayah.id;
                        const isChallengeMark = savedChallengeAyahId === ayah.id;
                        const isRegularMark = savedRegularAyahId === ayah.id;

                        return (
                          <div
                            key={ayah.id}
                            data-ayah-id={ayah.id}
                            ref={(node) => {
                              if (node) {
                                ayahRefs.current.set(ayah.id, node);
                                if (isThumnStart) thumnRefs.current.set(ayah.ti, node);
                              } else {
                                ayahRefs.current.delete(ayah.id);
                                if (isThumnStart) thumnRefs.current.delete(ayah.ti);
                              }
                            }}
                            onClick={(e) => handleAyahTap(e, ayah)}
                            className={`rounded-2xl p-3.5 sm:p-5 border transition-all cursor-pointer ${
                              isActiveAudio || isHighlighted
                                ? 'bg-[var(--gold-soft)]/80 border-[var(--gold-primary)] ring-2 ring-[var(--gold-primary)]/45 shadow-md'
                                : isChallengeMark
                                  ? 'bg-[var(--gold-soft)]/45 border-[#D4A843]/75'
                                  : isRegularMark
                                    ? 'bg-[var(--emerald-soft)]/45 border-[var(--emerald-rich)]/60'
                                    : 'bg-[var(--bg-elevated)]/75 border-[var(--border-subtle)] hover:border-[var(--border-ornate)]'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[var(--border-subtle)]/70">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                                <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)]">
                                  آية {toArabicDigits(ayah.a)}
                                </span>
                                {isChallengeMark && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#D4A843] text-[#07291F] font-extrabold">
                                    موضع التحدي
                                  </span>
                                )}
                                {isRegularMark && (
                                  <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-deep)] text-[#F4D992]">
                                    القراءة العادية
                                  </span>
                                )}
                                {settings.showThumnMarkers && isThumnStart && (
                                  <span className="px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold-primary)] border border-[var(--border-ornate)]">
                                    ۞ {thumnInfo.short}
                                  </span>
                                )}
                                {ayah.sj === 1 && (
                                  <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-deep)] text-[#F4D992]">
                                    ۩ سجدة
                                  </span>
                                )}
                              </div>

                              <div
                                className="flex flex-wrap items-center gap-1.5"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => handlePlaySelected(ayah)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:bg-[var(--emerald-deep)] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                                >
                                  {isActiveAudio ? (
                                    <Pause className="w-3.5 h-3.5" />
                                  ) : (
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                  )}
                                  <span>{isActiveAudio ? 'إيقاف' : 'تشغيل'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSaveChallengeResumeAyah(ayah)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                                    isChallengeMark
                                      ? 'bg-[#D4A843] border-[#D4A843] text-[#07291F]'
                                      : 'bg-[var(--gold-soft)]/70 border-[var(--border-ornate)] text-[var(--gold-primary)] hover:bg-[#D4A843] hover:text-[#07291F]'
                                  }`}
                                  title="حفظ آخر موضع لتحدي 60 حزباً (يستبدل موضع التحدي السابق فقط)"
                                >
                                  <Flame className="w-3.5 h-3.5" />
                                  <span>{isChallengeMark ? 'التحدي ✓' : 'للتحدي'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSaveRegularResumeAyah(ayah)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                                    isRegularMark
                                      ? 'bg-[var(--emerald-deep)] border-[var(--emerald-deep)] text-[#F4D992]'
                                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--emerald-deep)] hover:border-[var(--emerald-rich)]'
                                  }`}
                                  title="حفظ آخر موضع للقراءة العادية (يستبدل موضع القراءة العادية السابق فقط)"
                                >
                                  <BookmarkCheck className="w-3.5 h-3.5" />
                                  <span>{isRegularMark ? 'قراءتي ✓' : 'لقراءتي'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenImageModal(ayah)}
                                  className="p-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--emerald-deep)] hover:text-[var(--gold-primary)] cursor-pointer"
                                  aria-label={`تصميم صورة للآية ${ayah.a}`}
                                  title="تصميم صورة لآية أو عدة آيات"
                                >
                                  <ImageIcon className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleCopyAyah(ayah)}
                                  className="p-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-muted)] hover:text-[var(--emerald-deep)] cursor-pointer"
                                  aria-label={`نسخ الآية ${ayah.a}`}
                                >
                                  {copiedId === ayah.id ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>

                            <p
                              className="font-warsh warsh-reading-text text-[var(--ink-primary)]"
                              style={readingFontStyle}
                            >
                              {ayah.txt}
                              <AyahRosette number={ayah.a} active={isActiveAudio} />
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* End-of-Hizb Completion & Next Hizb Footer inside Mushaf flow */}
        {!loading && !error && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 mt-8 pt-5 border-t border-[var(--border-ornate)]/70 flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <div className="text-center sm:text-start">
              <p className="font-amiri text-lg font-bold text-[var(--emerald-deep)]">
                {isHizbCompleted
                  ? `تقبّل الله تلاوتك! أتممت الحزب ${toArabicDigits(currentHizb)} ✓`
                  : `نهاية الحزب ${toArabicDigits(currentHizb)} — هل أتممت وردك؟`}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => onToggleHizbComplete(currentHizb)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isHizbCompleted
                    ? 'bg-[var(--emerald-soft)] text-[var(--emerald-deep)] border border-[var(--emerald-rich)]/50'
                    : 'bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] shadow-md'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isHizbCompleted ? 'تم الإنجاز ✓' : 'أتممت الحزب اليوم ✓'}</span>
              </button>

              {currentHizb < 60 && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeHizb(currentHizb + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[var(--gold-soft)] hover:bg-[var(--gold-primary)] hover:text-[#07291F] text-[var(--gold-primary)] border border-[var(--border-ornate)] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>الحزب {toArabicDigits(currentHizb + 1)}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </article>

      {/* FLOATING VERSE CHOICE CARD (Appears ONLY when user taps a verse — NEVER auto-plays!) */}
      {selectedAyah && (
        <div
          role="dialog"
          aria-label="خيارات الآية المختارة"
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-x-3 sm:inset-x-auto sm:start-1/2 sm:-translate-x-1/2 z-50 sm:w-full sm:max-w-md rounded-3xl bg-[var(--bg-elevated)]/98 backdrop-blur-md border-2 border-[var(--gold-primary)] shadow-2xl p-3.5 sm:p-4"
          style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-[var(--emerald-deep)] truncate">
                  سورة {WARSH_SURAHS[selectedAyah.s - 1]?.nameAr} — آية {toArabicDigits(selectedAyah.a)}
                </p>
                <p className="text-[0.7rem] text-[var(--ink-muted)] truncate">
                  الحزب {toArabicDigits(selectedAyah.h)} • {THUMN_LABELS[selectedAyah.ti]?.full} • {reciter.nameAr}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedAyah(null)}
              aria-label="إغلاق خيارات الآية"
              className="p-1.5 rounded-xl bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            {/* Primary Audio Action: Play / Pause from this verse */}
            <button
              type="button"
              onClick={() => handlePlaySelected(selectedAyah)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition-colors"
            >
              {isPlaying && activeAyahId === selectedAyah.id ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>إيقاف التلاوة</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>تشغيل التلاوة من هذه الآية</span>
                </>
              )}
            </button>

            {/* Two Strictly Separate Single-Ribbon Save Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSaveChallengeRibbon(selectedAyah)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-2xl border text-xs font-extrabold cursor-pointer transition-colors ${
                  justSavedKind === 'challenge' || savedChallengeAyahId === selectedAyah.id
                    ? 'bg-[#D4A843] text-[#07291F] border-[#D4A843]'
                    : 'bg-[var(--gold-soft)] hover:bg-[#D4A843] hover:text-[#07291F] text-[var(--gold-primary)] border-[var(--border-ornate)]'
                }`}
                title="يحفظ آخر موضع لتحدي 60 حزباً فقط دون المساس بالقراءة العادية"
              >
                {justSavedKind === 'challenge' ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>تم حفظ موضع التحدي ✓</span>
                  </>
                ) : (
                  <>
                    <Flame className="w-4 h-4 shrink-0" />
                    <span>حفظ لتحدي 60 حزباً</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSaveRegularRibbon(selectedAyah)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-2xl border text-xs font-extrabold cursor-pointer transition-colors ${
                  justSavedKind === 'regular' || savedRegularAyahId === selectedAyah.id
                    ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[var(--emerald-deep)]'
                    : 'bg-[var(--emerald-soft)] hover:bg-[var(--emerald-deep)] hover:text-[#F4D992] text-[var(--emerald-deep)] border-[var(--emerald-rich)]/35'
                }`}
                title="يحفظ آخر موضع للقراءة العادية فقط دون المساس بالتحدي"
              >
                {justSavedKind === 'regular' ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>تم حفظ القراءة العادية ✓</span>
                  </>
                ) : (
                  <>
                    <BookmarkCheck className="w-4 h-4 shrink-0" />
                    <span>حفظ للقراءة العادية</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setSelectedAyah(null);
                onToggleChrome();
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald-deep)] hover:underline cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{chromeVisible ? 'إخفاء القائمة' : 'إظهار القائمة'}</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenImageModal(selectedAyah)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald-deep)] hover:text-[var(--gold-primary)] cursor-pointer"
                title="تصميم صورة لآية أو عدة آيات متتالية"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>صورة</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(selectedAyah)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-secondary)] hover:text-[var(--gold-primary)] cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{bookmarkSet.has(selectedAyah.id) ? 'إزالة من المفضلة' : 'آية مميزة'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyAyah(selectedAyah)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] cursor-pointer"
              >
                {copiedId === selectedAyah.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>نُسخت</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DISCREET FLOATING AUTO-SCROLL PILL (Visible ONLY while hands-free auto-scroll is active!) */}
      {autoScroll.isActive && !selectedAyah && !imageModalAyah && (
        <div
          className="fixed inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
          style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          <div
            role="region"
            aria-label="التحكم في التمرير التلقائي"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#0B4232]/92 text-[#FFF8EA] border border-[#D4A843]/75 shadow-xl backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1 ps-1 text-[0.7rem] font-bold text-[#F4D992]">
              <ChevronsDown className="w-3.5 h-3.5 animate-bounce" />
            </span>

            <div className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => autoScroll.setSpeed(1)}
                aria-pressed={autoScroll.speed === 1}
                className={`px-2.5 py-1 rounded-full text-[0.7rem] font-extrabold transition-colors cursor-pointer ${
                  autoScroll.speed === 1
                    ? 'bg-[#D4A843] text-[#07291F]'
                    : 'text-[#E8DFC8] hover:text-white'
                }`}
              >
                1 • هادئ
              </button>
              <button
                type="button"
                onClick={() => autoScroll.setSpeed(2)}
                aria-pressed={autoScroll.speed === 2}
                className={`px-2.5 py-1 rounded-full text-[0.7rem] font-extrabold transition-colors cursor-pointer ${
                  autoScroll.speed === 2
                    ? 'bg-[#D4A843] text-[#07291F]'
                    : 'text-[#E8DFC8] hover:text-white'
                }`}
              >
                2 • متوسط
              </button>
            </div>

            <button
              type="button"
              onClick={autoScroll.stop}
              aria-label="إيقاف التمرير التلقائي"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/14 hover:bg-white/24 text-[0.7rem] font-extrabold text-white transition-colors cursor-pointer"
            >
              <Pause className="w-3 h-3 fill-current" />
              <span>إيقاف</span>
            </button>
          </div>
        </div>
      )}

      {imageModalAyah && (
        <AyahImageModal
          initialAyah={imageModalAyah}
          surahAyahs={bySurah.get(imageModalAyah.s) ?? [imageModalAyah]}
          onClose={() => setImageModalAyah(null)}
        />
      )}
    </div>
  );
};
