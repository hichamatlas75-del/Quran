import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Plus, Minus, Share2, Download, Check, Loader2, RotateCcw } from 'lucide-react';
import type { WarshAyah } from '../types/quran';
import { WARSH_SURAHS } from '../data/warshMeta';
import { renderAyahsCardCanvas, shareAyahsAsImage } from '../utils/ayahShareCard';
import { RubStarIcon, toArabicDigits } from './Ornaments';

const MAX_VERSES_PER_CARD = 10;

interface AyahImageModalProps {
  initialAyah: WarshAyah;
  surahAyahs: WarshAyah[];
  onClose: () => void;
}

export const AyahImageModal: React.FC<AyahImageModalProps> = ({
  initialAyah,
  surahAyahs,
  onClose
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const initialIndex = useMemo(() => {
    const idx = surahAyahs.findIndex((a) => a.id === initialAyah.id);
    return idx >= 0 ? idx : 0;
  }, [surahAyahs, initialAyah.id]);

  const [startIdx, setStartIdx] = useState<number>(initialIndex);
  const [endIdx, setEndIdx] = useState<number>(initialIndex);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [rendering, setRendering] = useState<boolean>(true);
  const [actionBusy, setActionBusy] = useState<'share' | 'download' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setStartIdx(initialIndex);
    setEndIdx(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const selectedAyahs = useMemo(() => {
    if (surahAyahs.length === 0) return [initialAyah];
    const safeStart = Math.max(0, Math.min(startIdx, surahAyahs.length - 1));
    const safeEnd = Math.max(safeStart, Math.min(endIdx, surahAyahs.length - 1));
    return surahAyahs.slice(safeStart, safeEnd + 1);
  }, [surahAyahs, startIdx, endIdx, initialAyah]);

  const verseCount = selectedAyahs.length;
  const surahName = WARSH_SURAHS[initialAyah.s - 1]?.nameAr ?? '';
  const canAddPrev = startIdx > 0 && verseCount < MAX_VERSES_PER_CARD;
  const canTrimStart = startIdx < endIdx;
  const canAddNext = endIdx < surahAyahs.length - 1 && verseCount < MAX_VERSES_PER_CARD;
  const canTrimEnd = endIdx > startIdx;

  // Live preview rendering whenever verse range changes
  useEffect(() => {
    let cancelled = false;
    setRendering(true);
    renderAyahsCardCanvas(selectedAyahs)
      .then((canvas) => {
        if (cancelled) return;
        setPreviewUrl(canvas.toDataURL('image/png'));
      })
      .catch((err) => {
        console.error('Failed to render ayah card preview:', err);
      })
      .finally(() => {
        if (!cancelled) setRendering(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedAyahs]);

  const handleAction = async (mode: 'share' | 'download') => {
    if (actionBusy) return;
    setActionBusy(mode);
    setFeedback(null);
    try {
      const outcome = await shareAyahsAsImage(selectedAyahs, mode);
      setFeedback(outcome === 'shared' ? 'تمت المشاركة بنجاح ✓' : 'تم حفظ الصورة على جهازك ✓');
      window.setTimeout(() => setFeedback(null), 2400);
    } catch (err) {
      console.error('Failed to export ayah image:', err);
    } finally {
      setActionBusy(null);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const firstAyahNo = selectedAyahs[0]?.a ?? initialAyah.a;
  const lastAyahNo = selectedAyahs[selectedAyahs.length - 1]?.a ?? initialAyah.a;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-label="تصميم بطاقة آيات للمشاركة"
      className="andalusian-dialog"
    >
      <div className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-ornate)] shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-[var(--emerald-deep)] truncate">
                بطاقة صورة — سورة {surahName}
              </h2>
              <p className="text-[0.7rem] text-[var(--ink-muted)] truncate">
                {verseCount === 1
                  ? `آية واحدة (آية ${toArabicDigits(firstAyahNo)})`
                  : `${toArabicDigits(verseCount)} آيات (من ${toArabicDigits(firstAyahNo)} إلى ${toArabicDigits(lastAyahNo)})`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة البطاقة"
            className="p-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body: Range Picker + Live Preview */}
        <div className="overflow-y-auto overscroll-contain p-3.5 sm:p-4 space-y-3.5">
          {/* Multi-Verse Range Controls */}
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[var(--emerald-deep)]">
                تحديد نطاق الآيات (حتى {toArabicDigits(MAX_VERSES_PER_CARD)} آيات)
              </span>
              {verseCount > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setStartIdx(initialIndex);
                    setEndIdx(initialIndex);
                  }}
                  className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-[var(--ink-muted)] hover:text-[var(--emerald-deep)] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>آية واحدة</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* Start Ayah Control */}
              <div className="flex items-center justify-between gap-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2 py-1.5">
                <span className="text-[0.7rem] font-bold text-[var(--ink-muted)]">من آية</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={!canAddPrev}
                    onClick={() => setStartIdx((i) => Math.max(0, i - 1))}
                    aria-label="إضافة الآية السابقة"
                    title="إضافة الآية السابقة"
                    className="w-7 h-7 rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:bg-[var(--emerald-deep)] hover:text-white disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[2.1rem] text-center text-xs font-extrabold text-[var(--emerald-deep)]">
                    {toArabicDigits(firstAyahNo)}
                  </span>
                  <button
                    type="button"
                    disabled={!canTrimStart}
                    onClick={() => setStartIdx((i) => Math.min(endIdx, i + 1))}
                    aria-label="تقليص بداية النطاق"
                    title="تقليص بداية النطاق"
                    className="w-7 h-7 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* End Ayah Control */}
              <div className="flex items-center justify-between gap-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2 py-1.5">
                <span className="text-[0.7rem] font-bold text-[var(--ink-muted)]">إلى آية</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={!canTrimEnd}
                    onClick={() => setEndIdx((i) => Math.max(startIdx, i - 1))}
                    aria-label="حذف آخر آية"
                    title="حذف آخر آية"
                    className="w-7 h-7 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[2.1rem] text-center text-xs font-extrabold text-[var(--emerald-deep)]">
                    {toArabicDigits(lastAyahNo)}
                  </span>
                  <button
                    type="button"
                    disabled={!canAddNext}
                    onClick={() => setEndIdx((i) => Math.min(surahAyahs.length - 1, i + 1))}
                    aria-label="إضافة الآية التالية"
                    title="إضافة الآية التالية"
                    className="w-7 h-7 rounded-lg bg-[var(--gold-soft)] text-[var(--gold-primary)] hover:bg-[#D4A843] hover:text-[#07291F] disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* One-tap quick add next verse */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <button
                type="button"
                disabled={!canAddNext}
                onClick={() => setEndIdx((i) => Math.min(surahAyahs.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--gold-soft)] hover:bg-[#D4A843] text-[var(--gold-primary)] hover:text-[#07291F] border border-[var(--border-ornate)] text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة الآية التالية</span>
              </button>

              {verseCount >= MAX_VERSES_PER_CARD && (
                <span className="text-[0.68rem] font-bold text-[var(--gold-primary)]">
                  الحد الأقصى {toArabicDigits(MAX_VERSES_PER_CARD)} آيات للبطاقة
                </span>
              )}
            </div>
          </div>

          {/* Live Rendered Image Preview */}
          <div className="relative rounded-2xl overflow-hidden border border-[var(--border-ornate)] bg-[#06241B] flex items-center justify-center min-h-[220px]">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`معاينة بطاقة سورة ${surahName}`}
                className={`w-full max-h-[44dvh] object-contain transition-opacity duration-200 ${
                  rendering ? 'opacity-65' : 'opacity-100'
                }`}
              />
            ) : (
              <div className="py-16 flex flex-col items-center gap-2 text-[#F4D992]">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-xs font-bold">جارٍ تجهيز معاينة البطاقة...</span>
              </div>
            )}
            {rendering && previewUrl && (
              <div className="absolute top-2.5 end-2.5 px-2.5 py-1 rounded-full bg-[#06241B]/85 text-[#F4D992] border border-[#D4A843]/60 text-[0.68rem] font-bold inline-flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>تحديث...</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions: Share + Direct Save */}
        <div className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0 space-y-2">
          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="text-center text-xs font-extrabold text-[var(--emerald-deep)]"
            >
              {feedback}
            </p>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={actionBusy !== null || rendering}
              onClick={() => handleAction('share')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition-colors disabled:opacity-60"
            >
              {actionBusy === 'share' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : feedback ? (
                <Check className="w-4 h-4" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
              <span>مشاركة الصورة</span>
            </button>

            <button
              type="button"
              disabled={actionBusy !== null || rendering}
              onClick={() => handleAction('download')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-[var(--gold-soft)] hover:bg-[#D4A843] text-[var(--gold-primary)] hover:text-[#07291F] border border-[var(--border-ornate)] text-xs sm:text-sm font-extrabold cursor-pointer transition-colors disabled:opacity-60"
            >
              {actionBusy === 'download' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>حفظ PNG</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
