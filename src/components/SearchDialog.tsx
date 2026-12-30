import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Search, X, BookOpen } from 'lucide-react';
import type { WarshAyah } from '../types/quran';
import { WARSH_SURAHS } from '../data/warshMeta';
import { normalizeArabic } from '../utils/arabic';
import { RubStarIcon, toArabicDigits } from './Ornaments';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  searchAyahs: (query: string, limit?: number) => WarshAyah[];
  onSelectAyah: (hizb: number, ayahId: number) => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({
  open,
  onClose,
  searchAyahs,
  onSelectAyah
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 40);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const surahMatches = useMemo(() => {
    const q = normalizeArabic(query);
    if (!q) return [];
    return WARSH_SURAHS.filter(
      (s) =>
        normalizeArabic(s.nameAr).includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        String(s.number) === q
    ).slice(0, 4);
  }, [query]);

  const ayahMatches = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchAyahs(query, 30);
  }, [query, searchAyahs]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleSelectResult = (hizb: number, ayahId: number) => {
    // Dismiss mobile virtual keyboard & close modal cleanly before navigating
    inputRef.current?.blur();
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onSelectAyah(hizb, ayahId);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-label="البحث في القرآن الكريم برواية ورش"
      className="andalusian-dialog"
    >
      <div className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-ornate)] shadow-2xl overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <Search className="w-5 h-5 text-[var(--gold-primary)] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن آية أو كلمة أو اسم سورة (بدون تشكيل)..."
            aria-label="عبارة البحث في القرآن الكريم"
            className="flex-1 bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة البحث"
            className="p-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[min(65dvh,calc(100dvh-7rem))] overflow-y-auto overscroll-contain p-4 space-y-4">
          {query.trim().length < 2 && (
            <div className="text-center py-8 space-y-2">
              <RubStarIcon className="w-10 h-10 mx-auto text-[var(--gold-primary)]/70" />
              <p className="text-sm font-bold text-[var(--emerald-deep)]">
                ابحث في جميع آيات المصحف الشريف (6214 آية برواية ورش)
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                مثال: «الله لا إله إلا هو»، «الرحمن»، «يس»، أو رقم سورة
              </p>
            </div>
          )}

          {surahMatches.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold text-[var(--gold-primary)]">السور المطابقة</h2>
              <div className="grid grid-cols-2 gap-2">
                {surahMatches.map((s) => (
                  <button
                    key={s.number}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectResult(s.startHizb, s.startAyahId)}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--emerald-soft)]/70 hover:bg-[var(--emerald-deep)] hover:text-white text-[var(--emerald-deep)] border border-[var(--border-ornate)] transition-colors cursor-pointer"
                  >
                    <span className="font-amiri font-bold text-lg">سورة {s.nameAr}</span>
                    <span className="text-xs font-bold">الحزب {toArabicDigits(s.startHizb)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {ayahMatches.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold text-[var(--gold-primary)]">
                الآيات المطابقة ({toArabicDigits(ayahMatches.length)})
              </h2>
              <ul className="space-y-2">
                {ayahMatches.map((a) => {
                  const surah = WARSH_SURAHS[a.s - 1];
                  return (
                    <li key={a.id}>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleSelectResult(a.h, a.id)}
                        className="w-full text-start p-3 rounded-2xl bg-[var(--bg-elevated)] hover:bg-[var(--gold-soft)]/70 border border-[var(--border-subtle)] hover:border-[var(--gold-primary)] transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--emerald-deep)] mb-1">
                          <span className="inline-flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
                            سورة {surah?.nameAr} — آية {toArabicDigits(a.a)}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold-primary)]">
                            الحزب {toArabicDigits(a.h)}
                          </span>
                        </div>
                        <p className="font-warsh text-lg text-[var(--ink-primary)] leading-loose">
                          {a.txt}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {query.trim().length >= 2 && surahMatches.length === 0 && ayahMatches.length === 0 && (
            <p className="text-center text-sm text-[var(--ink-muted)] py-8">
              لم يتم العثور على نتائج مطابقة لـ «{query}».
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
};
