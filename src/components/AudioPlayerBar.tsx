import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Volume2,
  Loader2,
  AlertCircle,
  ChevronUp,
  ChevronDown,
  Radio
} from 'lucide-react';
import type { WarshAyah, WarshReciter } from '../types/quran';
import { WARSH_RECITERS } from '../data/reciters';
import { WARSH_SURAHS } from '../data/warshMeta';
import { toArabicDigits } from './Ornaments';

interface AudioPlayerBarProps {
  reciter: WarshReciter;
  onSelectReciter: (reciter: WarshReciter) => void;
  isPlaying: boolean;
  isBuffering: boolean;
  activeAyah: WarshAyah | null;
  activeSurahNumber: number;
  currentHizb: number;
  currentTime: number;
  duration: number;
  progressPercent: number;
  hizbAyahIndex: number;
  hizbAyahTotal: number;
  playbackRate: number;
  repeatAyah: boolean;
  audioError: string | null;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (seconds: number) => void;
  onCycleSpeed: () => void;
  onToggleRepeat: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  reciter,
  onSelectReciter,
  isPlaying,
  isBuffering,
  activeAyah,
  activeSurahNumber,
  currentHizb,
  currentTime,
  duration,
  progressPercent,
  hizbAyahIndex,
  hizbAyahTotal,
  playbackRate,
  repeatAyah,
  audioError,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onCycleSpeed,
  onToggleRepeat
}) => {
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const ayahReciters = WARSH_RECITERS.filter((r) => r.mode === 'ayah');
  const surahReciters = WARSH_RECITERS.filter((r) => r.mode === 'surah');
  const activeSurah = WARSH_SURAHS[activeSurahNumber - 1];

  const statusText = activeAyah
    ? `سورة ${WARSH_SURAHS[activeAyah.s - 1]?.nameAr} • آية ${toArabicDigits(activeAyah.a)}${
        hizbAyahIndex > 0 ? ` (${toArabicDigits(hizbAyahIndex)}/${toArabicDigits(hizbAyahTotal)})` : ''
      }`
    : reciter.mode === 'ayah'
      ? `الحزب ${toArabicDigits(currentHizb)} • تزامن فوري آية بآية`
      : `سورة ${activeSurah?.nameAr ?? ''} • تزامن ذكي`;

  return (
    <aside
      aria-label="مشغل التلاوة الصوتية برواية ورش"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#D4A843]/70 bg-gradient-to-l from-[#0A3A2C] via-[#0E4A38] to-[#082C21] text-[#FFF9EC] shadow-[0_-10px_35px_rgba(0,0,0,0.3)] pb-safe"
    >
      {/* Live Thin Golden Progress Line across top edge */}
      <div className="h-[3px] w-full bg-white/10 overflow-hidden" dir="ltr">
        <div
          className="h-full bg-gradient-to-r from-[#D4A843] to-[#F5D687] transition-[width] duration-150 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-5 pt-2 pb-1 sm:py-2.5 space-y-2">
        {audioError && (
          <div
            role="alert"
            className="flex items-center gap-2 text-xs font-bold text-amber-200 bg-black/25 px-3 py-1.5 rounded-lg border border-amber-400/40"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}

        {/* MOBILE COMPACT MINI-BAR (Single crisp row, expandable to full controls) */}
        <div className="flex sm:hidden items-center justify-between gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            className="w-11 h-11 rounded-full bg-[#D4A843] active:scale-95 text-[#07291F] flex items-center justify-center shadow-md shrink-0 cursor-pointer"
            aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل التلاوة'}
          >
            {isBuffering ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileExpanded((v) => !v)}
            className="flex-1 min-w-0 text-start py-1 cursor-pointer"
            aria-expanded={mobileExpanded}
            aria-label="عرض أو إخفاء خيارات القارئ والتحكم الصوتي"
          >
            <div className="flex items-center gap-1.5">
              {isPlaying && (
                <span className="inline-block w-2 h-2 rounded-full bg-[#F5D687] animate-pulse shrink-0" />
              )}
              <span className="text-xs font-extrabold text-[#FFF9EC] truncate">{reciter.nameAr}</span>
            </div>
            <p className="text-[0.72rem] text-[#E6DFCE]/85 truncate mt-0.5">{statusText}</p>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              className="w-9 h-9 rounded-xl bg-white/10 active:bg-white/20 text-[#FFF9EC] flex items-center justify-center cursor-pointer"
              aria-label={reciter.mode === 'ayah' ? 'الآية السابقة' : 'السورة السابقة'}
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="w-9 h-9 rounded-xl bg-white/10 active:bg-white/20 text-[#FFF9EC] flex items-center justify-center cursor-pointer"
              aria-label={reciter.mode === 'ayah' ? 'الآية التالية' : 'السورة التالية'}
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileExpanded((v) => !v)}
              className="w-9 h-9 rounded-xl bg-white/12 text-[#F4D992] flex items-center justify-center cursor-pointer"
              aria-label={mobileExpanded ? 'تصغير المشغل' : 'توسيع المشغل واختيار القارئ'}
            >
              {mobileExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE EXPANDED DRAWER CONTROLS */}
        {mobileExpanded && (
          <div className="sm:hidden pt-2 border-t border-white/15 space-y-2.5">
            <div>
              <label htmlFor="reciter-select-mobile" className="block text-[0.7rem] font-bold text-[#F4D992] mb-1">
                اختر القارئ برواية ورش عن نافع:
              </label>
              <select
                id="reciter-select-mobile"
                value={reciter.id}
                onChange={(e) => {
                  const found = WARSH_RECITERS.find((r) => r.id === e.target.value);
                  if (found) onSelectReciter(found);
                }}
                className="w-full bg-white/12 text-[#FFF9EC] border border-[#E7C26B]/45 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
              >
                <optgroup label="تزامن فوري دقيق آية بآية (ورش)" className="bg-[#0B3D2E] text-white">
                  {ayahReciters.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                      {r.nameAr} — تزامن فوري آية بآية
                    </option>
                  ))}
                </optgroup>
                <optgroup label="قراء المغرب وورش — سورة كاملة (تزامن ذكي)" className="bg-[#0B3D2E] text-white">
                  {surahReciters.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                      {r.nameAr} ({r.originAr}) — سورة كاملة
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="flex items-center gap-2" dir="ltr">
              <span className="text-[0.7rem] font-mono text-[#E6DFCE]/85 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.2}
                value={Math.min(currentTime, duration || 100)}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="شريط تقدم التلاوة"
                className="flex-1 h-2 accent-[#E5BC5B] cursor-pointer"
              />
              <span className="text-[0.7rem] font-mono text-[#E6DFCE]/85 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-[#F4D992]">
                <Radio className="w-3.5 h-3.5" />
                {reciter.mode === 'ayah' ? 'تزامن فوري آية بآية' : 'تزامن تلقائي مع السورة'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onCycleSpeed}
                  className="px-3 py-1.5 rounded-xl bg-white/12 text-xs font-bold text-[#F4D992] cursor-pointer"
                >
                  السرعة {playbackRate}x
                </button>
                <button
                  type="button"
                  onClick={onToggleRepeat}
                  aria-pressed={repeatAyah}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    repeatAyah
                      ? 'bg-[#D4A843] text-[#07291F]'
                      : 'bg-white/12 text-[#FFF9EC]'
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  <span>تكرار</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DESKTOP FULL SINGLE-ROW PLAYER */}
        <div className="hidden sm:flex items-center justify-between gap-3">
          {/* Reciter Selector & Live Sync Status */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-xl bg-[#D4A843]/20 border border-[#E7C26B]/55 text-[#F4D992] flex items-center justify-center shrink-0">
              <Volume2 className="w-4 h-4" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <label htmlFor="reciter-select" className="visually-hidden">
                  اختيار القارئ برواية ورش
                </label>
                <select
                  id="reciter-select"
                  value={reciter.id}
                  onChange={(e) => {
                    const found = WARSH_RECITERS.find((r) => r.id === e.target.value);
                    if (found) onSelectReciter(found);
                  }}
                  className="bg-white/12 text-[#FFF9EC] border border-[#E7C26B]/45 rounded-lg px-2.5 py-1 text-sm font-bold max-w-full truncate cursor-pointer"
                >
                  <optgroup label="تزامن فوري دقيق آية بآية (ورش عن نافع)" className="bg-[#0B3D2E] text-white">
                    {ayahReciters.map((r) => (
                      <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                        {r.nameAr} — تزامن فوري آية بآية
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="قراء المغرب وورش — سورة كاملة (تزامن ذكي)" className="bg-[#0B3D2E] text-white">
                    {surahReciters.map((r) => (
                      <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                        {r.nameAr} ({r.originAr}) — سورة كاملة
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <p className="text-xs text-[#E6DFCE]/85 truncate mt-0.5 flex items-center gap-1.5">
                {isPlaying && (
                  <span className="inline-block w-2 h-2 rounded-full bg-[#F5D687] animate-pulse shrink-0" />
                )}
                <span className="truncate">{statusText}</span>
              </p>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-end gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrev}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF9EC] transition-colors cursor-pointer"
                aria-label={reciter.mode === 'ayah' ? 'الآية السابقة' : 'السورة السابقة'}
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                className="w-10 h-10 rounded-full bg-[#D4A843] hover:bg-[#E7BE5F] text-[#07291F] flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل التلاوة'}
              >
                {isBuffering ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={onNext}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF9EC] transition-colors cursor-pointer"
                aria-label={reciter.mode === 'ayah' ? 'الآية التالية' : 'السورة التالية'}
              >
                <SkipBack className="w-4 h-4" />
              </button>
            </div>

            {/* Seek bar */}
            <div className="flex items-center gap-2 w-44 md:w-56" dir="ltr">
              <span className="text-[0.68rem] font-mono text-[#E6DFCE]/80 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.2}
                value={Math.min(currentTime, duration || 100)}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="شريط تقدم التلاوة"
                className="flex-1 h-1.5 accent-[#E5BC5B] cursor-pointer"
              />
              <span className="text-[0.68rem] font-mono text-[#E6DFCE]/80 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            {/* Speed & Repeat */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onCycleSpeed}
                className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-[#F4D992] cursor-pointer"
                aria-label={`سرعة التلاوة ${playbackRate}x`}
              >
                {playbackRate}x
              </button>
              <button
                type="button"
                onClick={onToggleRepeat}
                aria-pressed={repeatAyah}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  repeatAyah
                    ? 'bg-[#D4A843] text-[#07291F]'
                    : 'bg-white/10 hover:bg-white/20 text-[#FFF9EC]'
                }`}
                aria-label={repeatAyah ? 'إيقاف التكرار' : 'تكرار التلاوة'}
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
