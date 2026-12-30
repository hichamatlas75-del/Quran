import React, { useState, useEffect } from 'react';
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
  X,
  Radio,
  Headphones
} from 'lucide-react';
import type { ReaderSettings, WarshAyah, WarshReciter } from '../types/quran';
import { WARSH_RECITERS } from '../data/reciters';
import { WARSH_SURAHS } from '../data/warshMeta';
import { toArabicDigits } from './Ornaments';

interface AudioPlayerBarProps {
  reciter: WarshReciter;
  onSelectReciter: (reciter: WarshReciter) => void;
  isPlaying: boolean;
  isBuffering: boolean;
  timingReady: boolean;
  activeAyah: WarshAyah | null;
  activeSurahNumber: number;
  currentHizb: number;
  currentTime: number;
  duration: number;
  progressPercent: number;
  ayahProgress: number;
  hizbAyahIndex: number;
  hizbAyahTotal: number;
  playbackRate: number;
  repeatAyah: boolean;
  audioError: string | null;
  settings: ReaderSettings;
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void;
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
  timingReady,
  activeAyah,
  activeSurahNumber,
  currentHizb,
  currentTime,
  duration,
  ayahProgress,
  hizbAyahIndex,
  hizbAyahTotal,
  playbackRate,
  repeatAyah,
  audioError,
  settings,
  onUpdateSettings,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onCycleSpeed,
  onToggleRepeat
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const warshReciters = WARSH_RECITERS.filter((r) => r.riwayah === 'warsh');
  const hafsReciters = WARSH_RECITERS.filter((r) => r.riwayah === 'hafs');
  const activeSurah = WARSH_SURAHS[activeSurahNumber - 1];

  // Close drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  // Auto-open drawer if an audio error occurs so the user sees it immediately
  useEffect(() => {
    if (audioError) setDrawerOpen(true);
  }, [audioError]);

  const statusText = activeAyah
    ? `سورة ${WARSH_SURAHS[activeAyah.s - 1]?.nameAr} • آية ${toArabicDigits(activeAyah.a)}${
        hizbAyahIndex > 0 ? ` (${toArabicDigits(hizbAyahIndex)}/${toArabicDigits(hizbAyahTotal)})` : ''
      }`
    : `الحزب ${toArabicDigits(currentHizb)} • سورة ${activeSurah?.nameAr ?? ''}`;

  // Mini circular progress ring around floating Play/Pause button
  const ringRadius = 18;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - Math.max(0, Math.min(1, ayahProgress)));

  return (
    <>
      {/* FLOATING CORNER DRAWER HANDLE (Never blocks full width of the phone screen!) */}
      {!drawerOpen && (
        <div
          className="fixed z-40 start-3 sm:start-5 flex items-center gap-1.5 rounded-full bg-gradient-to-l from-[#0B4232]/95 to-[#082C21]/95 backdrop-blur-md border border-[#D4A843]/80 text-[#FFF9EC] shadow-[0_10px_30px_rgba(0,0,0,0.35)] p-1.5 transition-all"
          style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          role="region"
          aria-label="زر فتح مشغل التلاوة"
        >
          {/* Direct Play/Pause Button with live Ayah progress ring */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'إيقاف التلاوة مؤقتاً' : 'تشغيل التلاوة'}
            className="relative w-10 h-10 rounded-full bg-[#D4A843] hover:bg-[#E7BE5F] active:scale-95 text-[#07291F] flex items-center justify-center shrink-0 cursor-pointer transition-transform"
          >
            {isPlaying && (
              <svg
                className="absolute -inset-1 w-12 h-12 -rotate-90 pointer-events-none"
                viewBox="0 0 44 44"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(244, 217, 146, 0.25)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="#F5D687"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                />
              </svg>
            )}
            {isBuffering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          {/* Compact Drawer Trigger Pill */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-label="فتح درج التلاوة الصوتية واختيار القارئ"
            className="flex items-center gap-1.5 pe-2.5 ps-1 py-1 text-start cursor-pointer max-w-[11rem] sm:max-w-[15rem]"
          >
            {isPlaying ? (
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5D687] animate-pulse shrink-0" />
                  <span className="text-[0.72rem] font-extrabold text-[#FFF9EC] truncate block">
                    {activeAyah
                      ? `${WARSH_SURAHS[activeAyah.s - 1]?.nameAr} • ${toArabicDigits(activeAyah.a)}`
                      : reciter.nameAr}
                  </span>
                </div>
                <span className="text-[0.65rem] text-[#F4D992]/90 truncate block">{reciter.nameAr}</span>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFF9EC]">
                <Headphones className="w-3.5 h-3.5 text-[#F4D992]" />
                <span>التلاوة</span>
              </span>
            )}
            <ChevronUp className="w-4 h-4 text-[#F4D992] shrink-0" />
          </button>
        </div>
      )}

      {/* SLIDE-UP BOTTOM AUDIO DRAWER (TIROIR AUDIO) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="درج مشغل التلاوة الصوتية"
        >
          {/* Dimmed Backdrop (Tap outside to close drawer) */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
            aria-hidden="true"
          />

          {/* Bottom Sheet Panel */}
          <div className="relative z-10 w-full max-w-2xl rounded-t-3xl border-t-2 border-x border-[#D4A843]/80 bg-gradient-to-b from-[#0E4A38] via-[#0B3C2D] to-[#07291F] text-[#FFF9EC] shadow-2xl px-4 sm:px-6 pt-3 pb-safe">
            {/* Top Drag Handle & Header */}
            <div className="flex flex-col items-center mb-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="إغلاق درج التلاوة"
                className="w-12 h-1.5 rounded-full bg-white/30 hover:bg-white/50 mb-3 cursor-pointer"
              />
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#D4A843]/20 border border-[#E7C26B]/55 text-[#F4D992] flex items-center justify-center shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-white truncate">{reciter.nameAr}</span>
                      {timingReady && (
                        <span className="inline-flex items-center gap-1 text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-200 shrink-0">
                          <Radio className="w-3 h-3" />
                          تزامن فوري
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#E6DFCE]/85 truncate">{statusText}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="طي درج التلاوة"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF9EC] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {audioError && (
              <div
                role="alert"
                className="mb-3 flex items-center gap-2 text-xs font-bold text-amber-200 bg-black/30 px-3 py-2 rounded-xl border border-amber-400/40"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{audioError}</span>
              </div>
            )}

            {/* Reciter Picker */}
            <div className="mb-4">
              <label htmlFor="drawer-reciter-select" className="block text-xs font-bold text-[#F4D992] mb-1.5">
                اختر القارئ (جميع القراء بتزامن دقيق بالملي ثانية):
              </label>
              <select
                id="drawer-reciter-select"
                value={reciter.id}
                onChange={(e) => {
                  const found = WARSH_RECITERS.find((r) => r.id === e.target.value);
                  if (found) onSelectReciter(found);
                }}
                className="w-full bg-white/12 text-[#FFF9EC] border border-[#E7C26B]/50 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                <optgroup label="قراء ورش عن نافع — تزامن دقيق بالملي ثانية" className="bg-[#0B3D2E] text-white">
                  {warshReciters.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                      {r.nameAr} ({r.originAr}) — ورش
                    </option>
                  ))}
                </optgroup>
                <optgroup label="قراء الحرمين — تزامن دقيق بالملي ثانية (حفص)" className="bg-[#0B3D2E] text-white">
                  {hafsReciters.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#0B3D2E] text-white">
                      {r.nameAr} ({r.originAr})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Seek Bar */}
            <div className="mb-4 space-y-1">
              <div className="flex items-center gap-2.5" dir="ltr">
                <span className="text-xs font-mono text-[#E6DFCE]/85 tabular-nums w-11 text-start">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  aria-label="شريط تقدم التلاوة"
                  className="flex-1 h-2 accent-[#E5BC5B] cursor-pointer"
                />
                <span className="text-xs font-mono text-[#E6DFCE]/85 tabular-nums w-11 text-end">
                  {formatTime(duration)}
                </span>
              </div>
            </div>

            {/* Main Transport Controls */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <button
                type="button"
                onClick={onCycleSpeed}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-[#F4D992] cursor-pointer min-w-[3.5rem]"
                aria-label={`سرعة التلاوة ${playbackRate}x`}
              >
                {playbackRate}x
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  className="w-11 h-11 rounded-2xl bg-white/12 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                  aria-label="الآية السابقة"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="w-14 h-14 rounded-full bg-[#D4A843] hover:bg-[#E7BE5F] active:scale-95 text-[#07291F] flex items-center justify-center shadow-lg transition-transform cursor-pointer"
                  aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل التلاوة'}
                >
                  {isBuffering ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  className="w-11 h-11 rounded-2xl bg-white/12 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                  aria-label="الآية التالية"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleRepeat}
                aria-pressed={repeatAyah}
                className={`inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  repeatAyah
                    ? 'bg-[#D4A843] text-[#07291F]'
                    : 'bg-white/10 hover:bg-white/20 text-[#FFF9EC]'
                }`}
                aria-label={repeatAyah ? 'إيقاف تكرار الآية' : 'تكرار الآية الحالية'}
              >
                <Repeat className="w-4 h-4" />
                <span>تكرار</span>
              </button>
            </div>

            {/* Quick Sync Preference Toggles */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/15 pb-2">
              <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/8 text-xs font-semibold cursor-pointer">
                <span>لمس الآية للتشغيل</span>
                <input
                  type="checkbox"
                  checked={settings.tapToPlay}
                  onChange={(e) => onUpdateSettings({ tapToPlay: e.target.checked })}
                  className="w-4 h-4 accent-[#E5BC5B]"
                />
              </label>
              <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/8 text-xs font-semibold cursor-pointer">
                <span>تمرير تلقائي</span>
                <input
                  type="checkbox"
                  checked={settings.autoScrollAudio}
                  onChange={(e) => onUpdateSettings({ autoScrollAudio: e.target.checked })}
                  className="w-4 h-4 accent-[#E5BC5B]"
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
