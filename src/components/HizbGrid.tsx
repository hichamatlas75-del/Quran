import React, { useState, useMemo } from 'react';
import { CheckCircle2, Search, Sparkles, BookOpen } from 'lucide-react';
import { WARSH_HIZBS, WARSH_SURAHS, THUMN_LABELS } from '../data/warshMeta';
import type { DailyChallengeLog } from '../types/quran';
import { normalizeArabic } from '../utils/arabic';
import { RubStarIcon, toArabicDigits } from './Ornaments';

interface HizbGridProps {
  currentHizb: number;
  completedHizbs: Record<number, DailyChallengeLog>;
  suggestedHizb: number;
  onSelectHizb: (hizb: number, targetAyahId?: number) => void;
  onToggleHizbComplete: (hizb: number) => void;
}

export const HizbGrid: React.FC<HizbGridProps> = ({
  currentHizb,
  completedHizbs,
  suggestedHizb,
  onSelectHizb,
  onToggleHizbComplete
}) => {
  const [filter, setFilter] = useState<'all' | 'done' | 'remaining'>('all');
  const [query, setQuery] = useState('');
  const [expandedHizb, setExpandedHizb] = useState<number | null>(null);

  const filteredHizbs = useMemo(() => {
    const q = normalizeArabic(query);
    return WARSH_HIZBS.filter((h) => {
      const done = Boolean(completedHizbs[h.number]);
      if (filter === 'done' && !done) return false;
      if (filter === 'remaining' && done) return false;
      if (!q) return true;
      if (String(h.number) === q || toArabicDigits(h.number) === q) return true;
      const surahMatch = h.surahs.some((s) =>
        normalizeArabic(WARSH_SURAHS[s - 1]?.nameAr ?? '').includes(q)
      );
      return surahMatch || normalizeArabic(h.preview).includes(q);
    });
  }, [filter, query, completedHizbs]);

  const completedCount = Object.keys(completedHizbs).length;

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-l from-[#0B4232] via-[#115642] to-[#083024] text-[#FFF9EC] p-6 sm:p-7 border border-[#D4A843]/55 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-white/12 text-[#F4D992] border border-[#E7C26B]/35">
              <RubStarIcon className="w-4 h-4" />
              <span>التقسيم المغربي الأصيل — رواية ورش عن نافع</span>
            </div>
            <h1 className="font-amiri text-2xl sm:text-3xl font-bold">
              فهرس الأحزاب الستين (60 حزباً • 480 ثمناً)
            </h1>
            <p className="text-sm text-[#E5DFD0]/90">
              اختر أي حزب للقراءة والاستماع، أو استعرض أرباعه وأثمانه الثمانية للانتقال المباشر.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-3 border border-[#E7C26B]/35 shrink-0">
            <div className="text-center">
              <span className="block font-amiri text-2xl font-bold text-[#F4D992]">
                {toArabicDigits(completedCount)} / 60
              </span>
              <span className="text-xs text-[#E5DFD0]/85">أحزاب منجزة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث برقم الحزب (1–60) أو اسم السورة..."
            aria-label="ابحث في الأحزاب الستين"
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-[var(--bg-surface)] p-1 rounded-xl border border-[var(--border-subtle)]">
          {(
            [
              { id: 'all', label: `الكل (${toArabicDigits(60)})` },
              { id: 'remaining', label: `المتبقية (${toArabicDigits(60 - completedCount)})` },
              { id: 'done', label: `المنجزة (${toArabicDigits(completedCount)})` }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-[var(--emerald-deep)] text-white'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 60-Hizb Ornamental Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHizbs.map((hizb) => {
          const isDone = Boolean(completedHizbs[hizb.number]);
          const isCurrent = currentHizb === hizb.number;
          const isTodayTarget = suggestedHizb === hizb.number && !isDone;
          const isExpanded = expandedHizb === hizb.number;
          const startSurah = WARSH_SURAHS[hizb.startSurah - 1];
          const endSurah = WARSH_SURAHS[hizb.endSurah - 1];

          return (
            <div
              key={hizb.number}
              className={`rounded-2xl bg-[var(--bg-surface)] border transition-all flex flex-col justify-between ${
                isTodayTarget
                  ? 'border-[var(--gold-primary)] ring-2 ring-[var(--gold-primary)]/30 shadow-md'
                  : isCurrent
                    ? 'border-[var(--emerald-rich)] shadow-md'
                    : isDone
                      ? 'border-[var(--emerald-rich)]/45 bg-[var(--emerald-soft)]/30'
                      : 'border-[var(--border-ornate)]/75 hover:border-[var(--gold-primary)] hover:shadow-md'
              }`}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectHizb(hizb.number)}
                    className="flex items-center gap-3 text-start group cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center font-amiri text-xl font-bold border shrink-0 transition-transform group-hover:scale-105 ${
                        isDone
                          ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[#D4A843]'
                          : isTodayTarget
                            ? 'bg-[var(--gold-soft)] text-[var(--gold-primary)] border-[var(--gold-primary)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--emerald-deep)] border-[var(--border-ornate)]'
                      }`}
                    >
                      {toArabicDigits(hizb.number)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h2 className="font-bold text-base text-[var(--ink-primary)] group-hover:text-[var(--emerald-deep)]">
                          الحزب {toArabicDigits(hizb.number)}
                        </h2>
                        <span className="text-[0.68rem] font-bold px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                          الجزء {toArabicDigits(hizb.juz)}
                        </span>
                        {isTodayTarget && (
                          <span className="inline-flex items-center gap-0.5 text-[0.68rem] font-bold px-2 py-0.5 rounded-full bg-[var(--gold-primary)] text-[#07291F]">
                            <Sparkles className="w-3 h-3" />
                            ورد اليوم
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                        {startSurah?.nameAr}
                        {endSurah && endSurah.number !== startSurah?.number
                          ? ` ← ${endSurah.nameAr}`
                          : ''}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleHizbComplete(hizb.number)}
                    aria-pressed={isDone}
                    aria-label={isDone ? `إلغاء إنجاز الحزب ${hizb.number}` : `تحديد الحزب ${hizb.number} كمقروء`}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                      isDone
                        ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[var(--emerald-deep)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-muted)] border-[var(--border-subtle)] hover:text-[var(--emerald-deep)] hover:border-[var(--emerald-rich)]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Warsh Opening Excerpt */}
                <p className="font-warsh text-lg text-[var(--ink-primary)] bg-[var(--bg-elevated)]/70 rounded-xl px-3 py-2 border border-[var(--border-subtle)] truncate">
                  ﴿ {hizb.preview} ... ﴾
                </p>

                {/* Meta & Actions Row */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[var(--ink-muted)]">
                    ص {toArabicDigits(hizb.startPage)}–{toArabicDigits(hizb.endPage)} • {toArabicDigits(hizb.ayahCount)} آية
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedHizb(isExpanded ? null : hizb.number)}
                      className="font-bold text-[var(--gold-primary)] hover:underline cursor-pointer"
                    >
                      {isExpanded ? 'إخفاء الأثمان' : 'الأثمان (8)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectHizb(hizb.number)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:bg-[var(--emerald-deep)] hover:text-white font-bold transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>قراءة</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Expandable 8 Thumns Sub-navigation */}
              {isExpanded && (
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/45 p-3 grid grid-cols-2 gap-1.5 rounded-b-2xl">
                  {hizb.thumns.map((th) => {
                    const lbl = THUMN_LABELS[th.thumnInHizb];
                    return (
                      <button
                        key={th.thumnId}
                        type="button"
                        onClick={() => onSelectHizb(hizb.number, th.startAyahId)}
                        className="text-start p-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--gold-soft)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                      >
                        <span className="block text-[0.7rem] font-extrabold text-[var(--emerald-deep)]">
                          {lbl.isQuarter ? '۞ ' : ''}
                          {lbl.short}
                        </span>
                        <span className="block font-warsh text-xs text-[var(--ink-secondary)] truncate">
                          {th.preview}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredHizbs.length === 0 && (
        <div className="text-center py-12 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <p className="text-sm text-[var(--ink-muted)]">لا توجد أحزاب مطابقة لخيار التصفية الحالي.</p>
        </div>
      )}
    </section>
  );
};
