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
  LayoutGrid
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
  targetAyahId: number | null;
  onClearTargetAyah: () => void;
  onChangeHizb: (hizb: number) => void;
  onOpenHizbGrid: () => void;
  onPlayAyah: (ayah: WarshAyah) => void;
  onTogglePlay: () => void;
  onToggleBookmark: (ayah: WarshAyah) => void;
  onToggleHizbComplete: (hizb: number) => void;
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
  targetAyahId,
  onClearTargetAyah,
  onChangeHizb,
  onOpenHizbGrid,
  onPlayAyah,
  onTogglePlay,
  onToggleBookmark,
  onToggleHizbComplete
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

  // Auto-scroll to currently playing ayah when synchronized audio advances
  useEffect(() => {
    if (!activeAyahId || !settings.autoScrollAudio) return;
    const el = ayahRefs.current.get(activeAyahId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const found = ayahs.find((a) => a.id === activeAyahId);
    if (found) setSelectedThumn(found.ti);
  }, [activeAyahId, settings.autoScrollAudio, ayahs]);

  const surahNamesLabel = useMemo(() => {
    return hizbMeta.surahs
      .map((s) => WARSH_SURAHS[s - 1]?.nameAr)
      .filter(Boolean)
      .join(' • ');
  }, [hizbMeta]);

  // Group ayahs into segments by Surah start so we render illuminated Surah banners naturally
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
          // In Warsh an Nafi, Basmala is displayed above Surah 1 (not counted as Ayah 1) and all surahs except Surah 9 (At-Tawbah)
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

  return (
    <div className="space-y-5">
      {/* Illuminated Hizb Control & Navigation Card */}
      <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] shadow-md overflow-hidden">
        {/* Emerald-Gold Top Strip */}
        <div className="bg-gradient-to-l from-[#0B4232] via-[#0F523E] to-[#083024] text-[#FFF8EA] px-4 sm:px-6 py-4 border-b border-[#D4A843]/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#D4A843]/15 border border-[#E7C26B]/60 flex flex-col items-center justify-center text-[#F4D992] shrink-0">
                <span className="text-[0.65rem] font-bold leading-none opacity-85">الحزب</span>
                <span className="font-amiri text-xl font-bold leading-tight">
                  {toArabicDigits(currentHizb)}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-amiri text-xl sm:text-2xl font-bold text-white">
                    الحزب {toArabicDigits(currentHizb)} من ٦٠
                  </h1>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/12 border border-[#E7C26B]/40 text-[#F4D992]">
                    الجزء {toArabicDigits(hizbMeta.juz)}
                  </span>
                  {isSuggestedToday && !isHizbCompleted && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#D4A843] text-[#07291F]">
                      <Sparkles className="w-3 h-3" />
                      ورد تحدي اليوم
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#E5DFD0]/90 mt-0.5">
                  {surahNamesLabel} • الصفحات {toArabicDigits(hizbMeta.startPage)}–{toArabicDigits(hizbMeta.endPage)} • {toArabicDigits(hizbMeta.ayahCount)} آية
                </p>
              </div>
            </div>

            {/* Quick Hizb Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#D4A843] hover:bg-[#E2B957] text-[#07291F] text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'إيقاف التلاوة' : 'استماع للحزب'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleHizbComplete(currentHizb)}
                aria-pressed={isHizbCompleted}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  isHizbCompleted
                    ? 'bg-emerald-500/25 border-emerald-300/70 text-emerald-100'
                    : 'bg-white/10 hover:bg-white/18 border-[#E7C26B]/50 text-[#FFF8EA]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isHizbCompleted ? 'مُنجَز في التحدي ✓' : 'أتممت قراءة الحزب'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenHizbGrid}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">فهرس الأحزاب</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 8-Thumn (الأثمان والأرباع) Moroccan Strip */}
        <div className="px-3 sm:px-6 py-3 bg-[var(--bg-subtle)]/55">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-[var(--emerald-deep)] flex items-center gap-1.5">
              <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)]" />
              تقسيم الحزب إلى الأرباع والأثمان الثمانية (اضغط للانتقال السريع):
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => currentHizb > 1 && onChangeHizb(currentHizb - 1)}
                disabled={currentHizb <= 1}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--ink-primary)] disabled:opacity-40 hover:border-[var(--gold-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span>السابق</span>
              </button>
              <button
                type="button"
                onClick={() => currentHizb < 60 && onChangeHizb(currentHizb + 1)}
                disabled={currentHizb >= 60}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--ink-primary)] disabled:opacity-40 hover:border-[var(--gold-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>التالي</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
            {hizbMeta.thumns.map((thumn) => {
              const lbl = THUMN_LABELS[thumn.thumnInHizb];
              const isActive = selectedThumn === thumn.thumnInHizb;
              return (
                <button
                  key={thumn.thumnId}
                  type="button"
                  onClick={() => jumpToThumn(thumn.thumnInHizb)}
                  className={`px-2 py-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[var(--gold-bright)] shadow-sm'
                      : lbl.isQuarter
                        ? 'bg-[var(--gold-soft)]/80 text-[var(--ink-primary)] border-[var(--border-ornate)] hover:border-[var(--gold-primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
                  }`}
                >
                  <span className="block text-[0.72rem] font-extrabold leading-tight">
                    {lbl.isQuarter ? '۞ ' : ''}
                    {lbl.short}
                  </span>
                  <span
                    className={`block text-[0.65rem] truncate mt-0.5 font-warsh ${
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

      {/* Selected Ayah Action Micro-Bar (when user clicks an ayah in Mushaf mode) */}
      {selectedAyah && settings.readingMode === 'mushaf' && (
        <div
          role="region"
          aria-label="خيارات الآية المحددة"
          className="sticky top-[4.5rem] sm:top-[4.25rem] z-30 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--gold-primary)] shadow-lg"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--emerald-deep)]">
            <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)] shrink-0" />
            <span>
              سورة {WARSH_SURAHS[selectedAyah.s - 1]?.nameAr} — الآية {toArabicDigits(selectedAyah.a)}
            </span>
            <span className="text-[var(--ink-muted)] font-semibold hidden sm:inline">
              • {THUMN_LABELS[selectedAyah.ti]?.full} • صفحة {toArabicDigits(selectedAyah.p)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPlayAyah(selectedAyah)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--emerald-deep)] text-white text-xs font-bold hover:opacity-95 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{reciter.mode === 'ayah' ? 'تلاوة الآية' : 'تلاوة السورة'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(selectedAyah)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                bookmarkSet.has(selectedAyah.id)
                  ? 'bg-[var(--gold-soft)] border-[var(--gold-primary)] text-[var(--gold-primary)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-secondary)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{bookmarkSet.has(selectedAyah.id) ? 'محفوظة' : 'علامة'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyAyah(selectedAyah)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-[var(--gold-primary)] cursor-pointer"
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
      )}

      {/* Illuminated Moroccan Mushaf Reading Canvas */}
      <article className="mushaf-page relative rounded-3xl px-5 py-7 sm:px-10 sm:py-10 md:px-14 md:py-12 overflow-hidden">
        {/* Four Moroccan Zellige Corner Ornaments */}
        <ZelligeCorner className="w-12 h-12 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute top-2 start-2 pointer-events-none" />
        <ZelligeCorner className="w-12 h-12 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute top-2 end-2 -scale-x-100 pointer-events-none" />
        <ZelligeCorner className="w-12 h-12 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute bottom-2 start-2 -scale-y-100 pointer-events-none" />
        <ZelligeCorner className="w-12 h-12 sm:w-16 sm:h-16 text-[var(--gold-primary)] absolute bottom-2 end-2 -scale-x-100 -scale-y-100 pointer-events-none" />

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
                <div key={`${seg.surahNo}-${segIdx}`} className="mb-8 last:mb-0">
                  {seg.showHeader && surahMeta && (
                    <SurahHeaderBanner surah={surahMeta} showBasmala={seg.showBasmala} />
                  )}

                  {!seg.showHeader && segIdx === 0 && surahMeta && (
                    <div className="mb-5 text-center">
                      <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[var(--gold-soft)] border border-[var(--border-ornate)] font-amiri text-base font-bold text-[var(--emerald-deep)]">
                        <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)]" />
                        تتمة سُورَةِ {surahMeta.nameAr}
                      </span>
                    </div>
                  )}

                  {/* MODE 1: Flowing Traditional Moroccan Mushaf Page */}
                  {settings.readingMode === 'mushaf' ? (
                    <div
                      className="font-warsh text-[var(--ink-primary)] text-right sm:text-justify"
                      style={{
                        fontSize: `${settings.fontSizeRem}rem`,
                        lineHeight: 2.35
                      }}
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
                                className={`inline-flex items-center gap-1 align-middle me-2 px-2 py-0.5 rounded-lg text-[0.72rem] font-sans font-extrabold border select-none ${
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
                              onClick={() => setSelectedAyah(ayah)}
                              onDoubleClick={() => onPlayAyah(ayah)}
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
                                  className="inline-block mx-1 px-1.5 py-0.5 rounded bg-[var(--emerald-soft)] text-[var(--emerald-deep)] font-sans text-[0.68rem] font-bold align-middle"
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
                    <div className="space-y-3">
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
                            className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                              isActiveAudio
                                ? 'bg-[var(--gold-soft)]/70 border-[var(--gold-primary)] shadow-md'
                                : 'bg-[var(--bg-elevated)]/75 border-[var(--border-subtle)] hover:border-[var(--border-ornate)]'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-[var(--border-subtle)]/70">
                              <div className="flex items-center gap-2 text-xs font-bold">
                                <span className="px-2.5 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)]">
                                  آية {toArabicDigits(ayah.a)}
                                </span>
                                {settings.showThumnMarkers && isThumnStart && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold-primary)] border border-[var(--border-ornate)]">
                                    ۞ {thumnInfo.full}
                                  </span>
                                )}
                                {ayah.sj === 1 && (
                                  <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-deep)] text-[#F4D992]">
                                    ۩ سجدة تلاوة
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1.5">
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
                              className="font-warsh text-[var(--ink-primary)]"
                              style={{
                                fontSize: `${settings.fontSizeRem}rem`,
                                lineHeight: 2.2
                              }}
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
      <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-start">
          <p className="font-amiri text-xl font-bold text-[var(--emerald-deep)]">
            {isHizbCompleted
              ? `تقبّل الله تلاوتك! أتممت الحزب ${toArabicDigits(currentHizb)} بنجاح`
              : `نهاية الحزب ${toArabicDigits(currentHizb)} — هل أتممت وردك اليوم؟`}
          </p>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
            سجّل إنجاز هذا الحزب لاحتسابه في تحدي حزب كل يوم وتحديث سلسلتك اليومية.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleHizbComplete(currentHizb)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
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
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--gold-soft)] hover:bg-[var(--gold-primary)] hover:text-[#07291F] text-[var(--gold-primary)] border border-[var(--border-ornate)] text-sm font-bold transition-colors cursor-pointer"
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
