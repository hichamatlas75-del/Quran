import React, { useState, useMemo } from 'react';
import { Search, Volume2, BookOpen } from 'lucide-react';
import { WARSH_SURAHS } from '../data/warshMeta';
import { RubStarIcon, toArabicDigits } from './Ornaments';

interface SurahIndexProps {
  onOpenSurah: (hizb: number, startAyahId: number) => void;
  onPlaySurah: (surahNumber: number, hizb: number, startAyahId: number) => void;
}

function normalize(s: string) {
  return s
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .toLowerCase();
}

export const SurahIndex: React.FC<SurahIndexProps> = ({ onOpenSurah, onPlaySurah }) => {
  const [query, setQuery] = useState('');
  const [originFilter, setOriginFilter] = useState<'all' | 'meccan' | 'medinan'>('all');

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return WARSH_SURAHS.filter((s) => {
      if (originFilter === 'meccan' && !s.isMeccan) return false;
      if (originFilter === 'medinan' && s.isMeccan) return false;
      if (!q) return true;
      return (
        normalize(s.nameAr).includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    });
  }, [query, originFilter]);

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-[#0B4232] via-[#115642] to-[#083024] text-[#FFF9EC] p-6 sm:p-7 border border-[#D4A843]/55 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-amiri text-2xl sm:text-3xl font-bold">
              فهرس السور الكريمة (١١٤ سورة — عدد آيات ورش)
            </h1>
            <p className="text-sm text-[#E5DFD0]/90 mt-1">
              مرتبطة تلقائياً بالأحزاب الستين مع إمكانية القراءة الفورية أو تشغيل التلاوة مباشرة.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 border border-[#E7C26B]/35 text-xs font-bold text-[#F4D992]">
            <RubStarIcon className="w-4 h-4" />
            <span>٦٬٢١٤ آية برواية ورش</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم السورة أو رقمها (مثال: الكهف، يس، ٣٦)..."
            aria-label="ابحث في السور"
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-[var(--bg-surface)] p-1 rounded-xl border border-[var(--border-subtle)]">
          {(
            [
              { id: 'all', label: 'الكل (١١٤)' },
              { id: 'meccan', label: 'مكية' },
              { id: 'medinan', label: 'مدنية' }
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setOriginFilter(f.id)}
              aria-pressed={originFilter === f.id}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                originFilter === f.id
                  ? 'bg-[var(--emerald-deep)] text-white'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 114 Surahs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((surah) => (
          <div
            key={surah.number}
            className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)]/70 hover:border-[var(--gold-primary)] hover:shadow-md transition-all p-4 flex items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={() => onOpenSurah(surah.startHizb, surah.startAyahId)}
              className="flex items-center gap-3 text-start flex-1 min-w-0 group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-ornate)] flex items-center justify-center font-amiri text-lg font-bold text-[var(--emerald-deep)] shrink-0 group-hover:bg-[var(--emerald-deep)] group-hover:text-[#F4D992] transition-colors">
                {toArabicDigits(surah.number)}
              </div>
              <div className="min-w-0">
                <h2 className="font-amiri text-xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--emerald-deep)] truncate">
                  سورة {surah.nameAr}
                </h2>
                <div className="flex flex-wrap items-center gap-1.5 text-[0.72rem] text-[var(--ink-secondary)]">
                  <span>{surah.isMeccan ? 'مكية' : 'مدنية'}</span>
                  <span>•</span>
                  <span>{toArabicDigits(surah.ayahCount)} آية</span>
                  <span>•</span>
                  <span className="font-bold text-[var(--gold-primary)]">
                    الحزب {toArabicDigits(surah.startHizb)}
                  </span>
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onPlaySurah(surah.number, surah.startHizb, surah.startAyahId)}
                className="p-2 rounded-xl bg-[var(--gold-soft)] text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-[#07291F] transition-colors cursor-pointer"
                aria-label={`تشغيل سورة ${surah.nameAr}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenSurah(surah.startHizb, surah.startAyahId)}
                className="p-2 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:bg-[var(--emerald-deep)] hover:text-white transition-colors cursor-pointer"
                aria-label={`قراءة سورة ${surah.nameAr}`}
              >
                <BookOpen className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
