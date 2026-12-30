import React from 'react';
import type { SurahMeta } from '../data/warshMeta';

export function toArabicDigits(num: number | string): string {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/\d/g, (d) => arabicDigits[Number(d)]);
}

export const RubStarIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      rx="3"
      stroke="currentColor"
      strokeWidth="3.2"
    />
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      rx="3"
      stroke="currentColor"
      strokeWidth="3.2"
      transform="rotate(45 32 32)"
    />
    <circle cx="32" cy="32" r="9" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="32" cy="32" r="3.2" fill="currentColor" />
  </svg>
);

export const ZelligeCorner: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 4 H76 V14 C56 14 44 20 34 30 C24 40 18 52 14 76 H4 V4 Z"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M6 6 H68 M6 6 V68 M14 14 H52 M14 14 V52"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeOpacity="0.55"
    />
    <path
      d="M22 6 L28 18 L18 28 L6 22"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeOpacity="0.7"
    />
    <circle cx="15" cy="15" r="3.2" fill="currentColor" fillOpacity="0.75" />
  </svg>
);

export const AyahRosette: React.FC<{ number: number; active?: boolean }> = ({ number, active }) => (
  <span
    className={`inline-flex items-center justify-center relative align-middle mx-1.5 select-none ${
      active ? 'text-[var(--gold-primary)] scale-110' : 'text-[var(--gold-primary)]'
    }`}
    style={{ width: '2.05rem', height: '2.05rem' }}
    aria-label={`آية ${number}`}
  >
    <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="15.5"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? '0.18' : '0'}
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        transform="rotate(45 20 20)"
      />
      <circle cx="20" cy="4.2" r="1.4" fill="currentColor" />
      <circle cx="20" cy="35.8" r="1.4" fill="currentColor" />
      <circle cx="4.2" cy="20" r="1.4" fill="currentColor" />
      <circle cx="35.8" cy="20" r="1.4" fill="currentColor" />
    </svg>
    <span
      className="absolute inset-0 flex items-center justify-center font-amiri font-bold text-[var(--ink-primary)]"
      style={{ fontSize: number >= 100 ? '0.72rem' : '0.84rem', lineHeight: 1 }}
    >
      {toArabicDigits(number)}
    </span>
  </span>
);

export const SurahHeaderBanner: React.FC<{ surah: SurahMeta; showBasmala: boolean }> = ({
  surah,
  showBasmala
}) => (
  <div className="my-6 first:mt-2 text-center">
    <div className="surah-cartouche relative rounded-2xl px-4 py-3.5 sm:px-8 sm:py-4 text-[#FAF3E3] overflow-hidden">
      {/* Decorative left & right Rub stars */}
      <RubStarIcon className="w-9 h-9 text-[#E7C26B]/65 absolute start-3 top-1/2 -translate-y-1/2 hidden sm:block" />
      <RubStarIcon className="w-9 h-9 text-[#E7C26B]/65 absolute end-3 top-1/2 -translate-y-1/2 hidden sm:block" />

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
        <span className="text-xs font-semibold tracking-wide px-3 py-0.5 rounded-full bg-white/10 border border-[#E7C26B]/40 text-[#F4D992]">
          {surah.isMeccan ? 'مكية' : 'مدنية'}
        </span>

        <h2 className="font-amiri text-2xl sm:text-3xl font-bold tracking-wide text-[#FFF9EC] drop-shadow-sm">
          سُورَةُ {surah.nameAr}
        </h2>

        <span className="text-xs font-semibold tracking-wide px-3 py-0.5 rounded-full bg-white/10 border border-[#E7C26B]/40 text-[#F4D992]">
          {toArabicDigits(surah.ayahCount)} آية (ورش)
        </span>
      </div>
    </div>

    {showBasmala && (
      <p
        className="font-amiri text-2xl sm:text-3xl mt-4 mb-2 text-[var(--emerald-deep)] select-text"
        style={{ lineHeight: 1.8 }}
      >
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>
    )}
  </div>
);

export const AndalusianDivider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex items-center gap-3 my-4 text-[var(--gold-primary)]" aria-hidden={!label}>
    <div className="h-px flex-1 bg-gradient-to-l from-[var(--gold-primary)]/60 to-transparent" />
    <div className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] border border-[var(--border-ornate)]">
      <RubStarIcon className="w-4 h-4" />
      {label && <span>{label}</span>}
    </div>
    <div className="h-px flex-1 bg-gradient-to-r from-[var(--gold-primary)]/60 to-transparent" />
  </div>
);
