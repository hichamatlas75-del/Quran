import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  Bookmark,
  Copy,
  Check,
  CheckCircle2,
  Sparkles,
  Volume2,
  LayoutGrid,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import type { WarshAyah, ReaderSettings, WarshReciter } from '../types/quran';
import { WARSH_HIZBS, WARSH_SURAHS, THUMN_LABELS } from '../data/warshMeta';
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
  loading: boolean;
  error: string | null;
  settings: ReaderSettings;
  activeAyahId: number | null;
  isPlaying: boolean;
  reciter: WarshReciter;
  bookmarkSet: Set<number>;
  isHizbCompleted: boolean;
  isSuggestedToday: boolean;
  focusMode: boolean;
  targetAyahId: number | null;
  onClearTargetAyah: () => void;
  onChangeHizb: (hizb: number) => void;
  onOpenHizbGrid: () => void;
  onPlayAyah: (ayah: WarshAyah) => void;
  onTogglePlay: () => void;
  onToggleBookmark: (ayah: WarshAyah) => void;
  onToggleHizbComplete: (hizb: number) => void;
  onToggleFocusMode: () => void;
}

export const MushafReader: React.FC<MushafReaderProps> = ({
  currentHizb,
  ayahs,
  loading,
  error,
  settings,
  activeAyahId,
  isPlaying,
  reciter,
  bookmarkSet,
  isHizbCompleted,
  isSuggestedToday,
  focusMode,
  targetAyahId,
  onClearTargetAyah,
  onChangeHizb,
  onOpenHizbGrid,
  onPlayAyah,
  onTogglePlay,
  onToggleBookmark,
  onToggleHizbComplete,
  onToggleFocusMode
}) => {
  const hizbMeta = WARSH_HIZBS[currentHizb - 1];
  const [selectedThumn, setSelectedThumn] = useState<number>(1);
  const [selectedAyah, setSelectedAyah] = useState<WarshAyah | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const ayahRefs = useRef<Map<number, HTMLElement>>(new Map());
  const thumnRefs = useRef<Map<number, HTMLElement>>(new Map());

  // Reset selected thumn when changing hizb
  useEffect(() => {
    setSelectedThumn(1);
    setSelectedAyah(null);
  }, [currentHizb]);

  // Auto-scroll to targeted ayah (from search/bookmarks/surah jump)
  useEffect(() => {
    if (!targetAyahId || ayahs.length === 0) return;
    const el = ayahRefs.current.get(targetAyahId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const found = ayahs.find((a) => a.id === targetAyahId);
      if (found) {
        setSelectedAyah(found);
        setSelectedThumn(found.ti);
      }
      onClearTargetAyah();
    }
  }, [targetAyahId, ayahs, onClearTargetAyah]);

  // Smart non-jitter auto-scroll when synchronized audio advances to next ayah
  useEffect(() => {
    if (!activeAyahId || !settings.autoScrollAudio) return;
    const el = ayahRefs.current.get(activeAyahId);
    if (el) {
      const rect = el.getBoundingClientRect();
      const topSafe = focusMode ? 60 : 120;
      const bottomSafe = window.innerHeight - 135;
      if (rect.top < topSafe || rect.bottom > bottomSafe) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    const found = ayahs.find((a) => a.id === activeAyahId);
    if (found) setSelectedThumn(found.ti);
  }, [activeAyahId, settings.autoScrollAudio, ayahs, focusMode]);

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
  };

  const handleAyahTap = (ayah: WarshAyah) => {
    setSelectedAyah(ayah);
    setSelectedThumn(ayah.ti);
    // Instant audio-text sync on tap!
    if (settings.tapToPlay || isPlaying) {
      onPlayAyah(ayah);
    }
  };

  const handleCopyAyah = async (ayah: WarshAyah) => {
    const surahName = WARSH_SURAHS[ayah.s - 1]?.nameAr ?? '';
    const copyText = `﴿${ayah.txt}﴾ [سورة ${surahName} — آية ${toArabicDigits(ayah.a)} | رواية ورش عن نافع]`;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopiedId(ayah.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const readingFontStyle = {
    '--mushaf-fs': `${settings.fontSizeRem}rem`
  } as React.CSSProperties;

  return (
    <div className="space-y-3 sm:space-y-5">
      {/* Compact Focus Mode Floating Exit Pill */}
      {focusMode && (
        <div className="sticky top-2 z-30 flex items-center justify-between gap-2 px-3 py-1.5 rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-ornate)] shadow-md">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--emerald-deep)]">
            <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)]" />
            <span>
              الحزب {toArabicDigits(currentHizb)} / 60 • {surahNamesLabel}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => currentHizb > 1 && onChangeHizb(currentHizb - 1)}
              disabled={currentHizb <= 1}
              className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer"
              aria-label="الحزب السابق"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => currentHizb < 60 && onChangeHizb(currentHizb + 1)}
              disabled={currentHizb >= 60}
              className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer"
              aria-label="الحزب التالي"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleFocusMode}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--emerald-deep)] text-white text-xs font-bold cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      )}

      {/* Illuminated Hizb Control & Navigation Card (hidden in Focus Mode) */}
      {!focusMode && (
        <section className="rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] shadow-md overflow-hidden">
          {/* Emerald-Gold Top Strip */}
          <div className="bg-gradient-to-l from-[#0B4232] via-[#0F523E] to-[#083024] text-[#FFF8EA] px-3.5 sm:px-6 py-3 sm:py-4 border-b border-[#D4A843]/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#D4A843]/15 border border-[#E7C26B]/60 flex flex-col items-center justify-center text-[#F4D992] shrink-0">
                  <span className="text-[0.58rem] sm:text-[0.65rem] font-bold leading-none opacity-85">الحزب</span>
                  <span className="font-amiri text-lg sm:text-xl font-bold leading-tight">
                    {toArabicDigits(currentHizb)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h1 className="font-amiri text-lg sm:text-2xl font-bold text-white leading-tight">
                      الحزب {toArabicDigits(currentHizb)} من 60
                    </h1>
                    <span className="text-[0.68rem] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-white/12 border border-[#E7C26B]/40 text-[#F4D992]">
                      الجزء {toArabicDigits(hizbMeta.juz)}
                    </span>
                    {isSuggestedToday && !isHizbCompleted && (
                      <span className="inline-flex items-center gap-1 text-[0.68rem] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-[#D4A843] text-[#07291F]">
                        <Sparkles className="w-3 h-3" />
                        ورد اليوم
                      </span>
                    )}
                  </div>
                  <p className="text-[0.72rem] sm:text-sm text-[#E5DFD0]/90 mt-0.5 truncate">
                    {surahNamesLabel} • ص {toArabicDigits(hizbMeta.startPage)}–{toArabicDigits(hizbMeta.endPage)} • {toArabicDigits(hizbMeta.ayahCount)} آية
                  </p>
                </div>
              </div>

              {/* Quick Hizb Actions */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#D4A843] hover:bg-[#E2B957] text-[#07291F] text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{isPlaying ? 'إيقاف' : 'استماع'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleHizbComplete(currentHizb)}
                  aria-pressed={isHizbCompleted}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    isHizbCompleted
                      ? 'bg-emerald-500/25 border-emerald-300/70 text-emerald-100'
                      : 'bg-white/10 hover:bg-white/18 border-[#E7C26B]/50 text-[#FFF8EA]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{isHizbCompleted ? 'مُنجَز ✓' : 'أتممته'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleFocusMode}
                  aria-label="وضع القراءة بملء الشاشة"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenHizbGrid}
                  aria-label="فهرس الأحزاب الستين"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span className="hidden sm:inline">فهرس الأحزاب</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive 8-Thumn Strip: Horizontal Snap Carousel on Mobile, 8-Column Grid on Desktop */}
          <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[var(--bg-subtle)]/55">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[0.72rem] sm:text-xs font-bold text-[var(--emerald-deep)] flex items-center gap-1.5 truncate">
                <RubStarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--gold-primary)] shrink-0" />
                <span className="truncate">الأثمان الثمانية (اضغط للانتقال)</span>
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => currentHizb > 1 && onChangeHizb(currentHizb - 1)}
                  disabled={currentHizb <= 1}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[0.72rem] sm:text-xs font-bold text-[var(--ink-primary)] disabled:opacity-40 hover:border-[var(--gold-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
                <button
                  type="button"
                  onClick={() => currentHizb < 60 && onChangeHizb(currentHizb + 1)}
                  disabled={currentHizb >= 60}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[0.72rem] sm:text-xs font-bold text-[var(--ink-primary)] disabled:opacity-40 hover:border-[var(--gold-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>التالي</span>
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
                    className={`snap-start shrink-0 min-w-[5.1rem] sm:min-w-0 px-2 py-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[var(--gold-bright)] shadow-sm'
                        : lbl.isQuarter
                          ? 'bg-[var(--gold-soft)]/80 text-[var(--ink-primary)] border-[var(--border-ornate)] hover:border-[var(--gold-primary)]'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
                    }`}
                  >
                    <span className="block text-[0.7rem] sm:text-[0.72rem] font-extrabold leading-tight">
                      {lbl.isQuarter ? '۞ ' : ''}
                      {lbl.short}
                    </span>
                    <span
                      className={`block text-[0.64rem] truncate mt-0.5 font-warsh ${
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
        </section>
      )}

      {/* Selected Ayah Action Micro-Bar (compact single row on mobile with dismiss) */}
      {selectedAyah && settings.readingMode === 'mushaf' && (
        <div
          role="region"
          aria-label="خيارات الآية المحددة"
          className="sticky top-2 sm:top-[4.25rem] z-30 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[var(--bg-elevated)]/95 backdrop-blur-md border border-[var(--gold-primary)] shadow-lg"
        >
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--emerald-deep)] min-w-0">
            <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)] shrink-0" />
            <span className="truncate">
              {WARSH_SURAHS[selectedAyah.s - 1]?.nameAr} • آية {toArabicDigits(selectedAyah.a)}
            </span>
            <span className="text-[var(--ink-muted)] font-semibold hidden md:inline">
              • {THUMN_LABELS[selectedAyah.ti]?.full} • ص {toArabicDigits(selectedAyah.p)}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onPlayAyah(selectedAyah)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--emerald-deep)] text-white text-xs font-bold hover:opacity-95 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">{reciter.mode === 'ayah' ? 'تلاوة' : 'تشغيل'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(selectedAyah)}
              aria-label="حفظ علامة مرجعية"
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1 cursor-pointer ${
                bookmarkSet.has(selectedAyah.id)
                  ? 'bg-[var(--gold-soft)] border-[var(--gold-primary)] text-[var(--gold-primary)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{bookmarkSet.has(selectedAyah.id) ? 'محفوظة' : 'علامة'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyAyah(selectedAyah)}
              aria-label="نسخ الآية"
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-bold bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-[var(--gold-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedId === selectedAyah.id ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{copiedId === selectedAyah.id ? 'نُسخت' : 'نسخ'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedAyah(null)}
              aria-label="إغلاق الشريط"
              className="p-1.5 rounded-xl text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Illuminated Moroccan Mushaf Reading Canvas */}
      <article className="mushaf-page relative rounded-2xl sm:rounded-3xl px-3.5 py-5 sm:px-10 sm:py-10 md:px-14 md:py-12 overflow-hidden">
        {/* Four Moroccan Zellige Corner Ornaments (subtle & compact on mobile) */}
        <ZelligeCorner className="w-8 h-8 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute top-1.5 start-1.5 sm:top-2 sm:start-2 pointer-events-none opacity-80 sm:opacity-100" />
        <ZelligeCorner className="w-8 h-8 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute top-1.5 end-1.5 sm:top-2 sm:end-2 -scale-x-100 pointer-events-none opacity-80 sm:opacity-100" />
        <ZelligeCorner className="w-8 h-8 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute bottom-1.5 start-1.5 sm:bottom-2 sm:start-2 -scale-y-100 pointer-events-none opacity-80 sm:opacity-100" />
        <ZelligeCorner className="w-8 h-8 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute bottom-1.5 end-1.5 sm:bottom-2 sm:end-2 -scale-x-100 -scale-y-100 pointer-events-none opacity-80 sm:opacity-100" />

        {loading && (
          <div className="py-20 text-center space-y-3">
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
            {settings.tapToPlay && settings.readingMode === 'mushaf' && !isPlaying && (
              <p className="text-center text-[0.7rem] sm:text-xs font-semibold text-[var(--ink-muted)] mb-3">
                المس أي آية للاستماع المتزامن الفوري • {reciter.nameAr}
              </p>
            )}

            {segments.map((seg, segIdx) => {
              const surahMeta = WARSH_SURAHS[seg.surahNo - 1];
              return (
                <div key={`${seg.surahNo}-${segIdx}`} className="mb-6 sm:mb-8 last:mb-0">
                  {seg.showHeader && surahMeta && (
                    <SurahHeaderBanner surah={surahMeta} showBasmala={seg.showBasmala} />
                  )}

                  {!seg.showHeader && segIdx === 0 && surahMeta && (
                    <div className="mb-4 text-center">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--gold-soft)] border border-[var(--border-ornate)] font-amiri text-sm sm:text-base font-bold text-[var(--emerald-deep)]">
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
                        const isActiveAudio = activeAyahId === ayah.id;
                        const isSelected = selectedAyah?.id === ayah.id;
                        const isBookmarked = bookmarkSet.has(ayah.id);

                        return (
                          <React.Fragment key={ayah.id}>
                            {settings.showThumnMarkers && isThumnStart && (
                              <span
                                ref={(node) => {
                                  if (node) thumnRefs.current.set(ayah.ti, node);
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
                              ref={(node) => {
                                if (node) ayahRefs.current.set(ayah.id, node);
                              }}
                              onClick={() => handleAyahTap(ayah)}
                              className={`ayah-inline ${
                                isActiveAudio
                                  ? 'ayah-inline-active'
                                  : isSelected
                                    ? 'bg-[var(--gold-soft)]/85'
                                    : ''
                              } ${isBookmarked ? 'ayah-inline-bookmarked' : ''}`}
                            >
                              {ayah.txt}
                              {ayah.sj === 1 && (
                                <span
                                  className="inline-block mx-1 px-1.5 py-0.5 rounded bg-[var(--emerald-soft)] text-[var(--emerald-deep)] font-sans text-[0.65rem] font-bold align-middle"
                                  title="موضع سجدة تلاوة برواية ورش"
                                >
                                  ۩ سجدة
                                </span>
                              )}
                              <AyahRosette number={ayah.a} active={isActiveAudio || isSelected} />
                            </span>{' '}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ) : (
                    /* MODE 2: Verse-by-Verse Study & Audio View */
                    <div className="space-y-2.5 sm:space-y-3">
                      {seg.ayahs.map((ayah) => {
                        const isThumnStart =
                          ayah.id === hizbMeta.thumns[ayah.ti - 1]?.startAyahId;
                        const thumnInfo = THUMN_LABELS[ayah.ti];
                        const isActiveAudio = activeAyahId === ayah.id;
                        const isBookmarked = bookmarkSet.has(ayah.id);

                        return (
                          <div
                            key={ayah.id}
                            ref={(node) => {
                              if (node) {
                                ayahRefs.current.set(ayah.id, node);
                                if (isThumnStart) thumnRefs.current.set(ayah.ti, node);
                              }
                            }}
                            onClick={() => settings.tapToPlay && onPlayAyah(ayah)}
                            className={`rounded-2xl p-3.5 sm:p-5 border transition-all cursor-pointer ${
                              isActiveAudio
                                ? 'bg-[var(--gold-soft)]/75 border-[var(--gold-primary)] shadow-md'
                                : 'bg-[var(--bg-elevated)]/75 border-[var(--border-subtle)] hover:border-[var(--border-ornate)]'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[var(--border-subtle)]/70">
                              <div className="flex items-center gap-1.5 text-xs font-bold">
                                <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)]">
                                  آية {toArabicDigits(ayah.a)}
                                </span>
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
                                className="flex items-center gap-1.5"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => onPlayAyah(ayah)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:bg-[var(--emerald-deep)] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                                  aria-label={`تشغيل الآية ${ayah.a}`}
                                >
                                  <Play className="w-3.5 h-3.5 fill-current" />
                                  <span>استماع</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleBookmark(ayah)}
                                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                                    isBookmarked
                                      ? 'bg-[var(--gold-soft)] border-[var(--gold-primary)] text-[var(--gold-primary)]'
                                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-muted)] hover:text-[var(--gold-primary)]'
                                  }`}
                                  aria-label={`حفظ علامة عند الآية ${ayah.a}`}
                                >
                                  <Bookmark className="w-3.5 h-3.5" />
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
      </article>

      {/* End-of-Hizb Completion & Next Hizb Footer Card */}
      <section className="rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3.5">
        <div className="text-center sm:text-start">
          <p className="font-amiri text-lg sm:text-xl font-bold text-[var(--emerald-deep)]">
            {isHizbCompleted
              ? `تقبّل الله تلاوتك! أتممت الحزب ${toArabicDigits(currentHizb)} بنجاح`
              : `نهاية الحزب ${toArabicDigits(currentHizb)} — هل أتممت وردك اليوم؟`}
          </p>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
            سجّل إنجاز هذا الحزب لاحتسابه في تحدي حزب كل يوم وتحديث سلسلتك اليومية.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onToggleHizbComplete(currentHizb)}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              isHizbCompleted
                ? 'bg-[var(--emerald-soft)] text-[var(--emerald-deep)] border border-[var(--emerald-rich)]/50'
                : 'bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] shadow-md'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isHizbCompleted ? 'تم تسجيل الإنجاز ✓ (إلغاء)' : 'أتممت الحزب اليوم ✓'}
            </span>
          </button>

          {currentHizb < 60 && (
            <button
              type="button"
              onClick={() => {
                onChangeHizb(currentHizb + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-[var(--gold-soft)] hover:bg-[var(--gold-primary)] hover:text-[#07291F] text-[var(--gold-primary)] border border-[var(--border-ornate)] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>الحزب {toArabicDigits(currentHizb + 1)}</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
