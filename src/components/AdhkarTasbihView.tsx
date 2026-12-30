import React, { useState, useMemo } from 'react';
import type { User } from 'firebase/auth';
import {
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Vibrate,
  Cloud,
  CloudOff,
  WifiOff,
  RefreshCw,
  LogIn,
  BookHeart,
  CircleDot
} from 'lucide-react';
import type { DhikrCategory, SpiritualState, SyncStatus } from '../types/quran';
import { ADHKAR_LIST, DHIKR_CATEGORIES, TASBIH_PHRASES } from '../data/adhkarData';
import { RubStarIcon } from './Ornaments';

interface AdhkarTasbihViewProps {
  spiritual: SpiritualState;
  user: User | null;
  syncStatus: SyncStatus;
  onSignIn: () => void;
  onIncrementTasbih: () => void;
  onResetCurrentTasbih: () => void;
  onSelectTasbihPhrase: (phraseId: string, defaultTarget: number) => void;
  onSetTasbihTarget: (target: number) => void;
  onMarkDhikrDone: (dhikrId: string) => void;
  onResetAdhkarDay: () => void;
}

const TARGET_PRESETS = [33, 99, 100, 1000];

export const AdhkarTasbihView: React.FC<AdhkarTasbihViewProps> = ({
  spiritual,
  user,
  syncStatus,
  onSignIn,
  onIncrementTasbih,
  onResetCurrentTasbih,
  onSelectTasbihPhrase,
  onSetTasbihTarget,
  onMarkDhikrDone,
  onResetAdhkarDay
}) => {
  const [subTab, setSubTab] = useState<'tasbih' | 'adhkar'>('tasbih');
  const [dhikrCategory, setDhikrCategory] = useState<DhikrCategory>('sabah');
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [dhikrCounts, setDhikrCounts] = useState<Record<string, number>>({});

  const activePhrase =
    TASBIH_PHRASES.find((p) => p.id === spiritual.tasbihPhraseId) ?? TASBIH_PHRASES[0];

  const doneSet = useMemo(() => new Set(spiritual.adhkarDoneIds), [spiritual.adhkarDoneIds]);

  const categoryAdhkar = useMemo(
    () => ADHKAR_LIST.filter((item) => item.category === dhikrCategory),
    [dhikrCategory]
  );

  const categoryCompletedCount = useMemo(
    () => categoryAdhkar.filter((item) => doneSet.has(item.id)).length,
    [categoryAdhkar, doneSet]
  );

  // Tasbih circular ring progress
  const ringRadius = 86;
  const ringCirc = 2 * Math.PI * ringRadius;
  const modCount =
    spiritual.tasbihCurrent === 0
      ? 0
      : spiritual.tasbihCurrent % spiritual.tasbihTarget === 0
        ? spiritual.tasbihTarget
        : spiritual.tasbihCurrent % spiritual.tasbihTarget;
  const ringPercent = Math.min(1, modCount / Math.max(1, spiritual.tasbihTarget));
  const ringOffset = ringCirc * (1 - ringPercent);
  const completedRounds = Math.floor(spiritual.tasbihCurrent / Math.max(1, spiritual.tasbihTarget));

  const triggerHaptic = (pattern: number | number[]) => {
    if (hapticsEnabled && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore
      }
    }
  };

  const handleTasbihTap = () => {
    const nextCount = spiritual.tasbihCurrent + 1;
    if (nextCount % spiritual.tasbihTarget === 0) {
      triggerHaptic([30, 50, 35]);
    } else {
      triggerHaptic(14);
    }
    onIncrementTasbih();
  };

  const handleDhikrTap = (id: string, target: number) => {
    if (doneSet.has(id)) return;
    const current = dhikrCounts[id] ?? 0;
    const next = current + 1;
    setDhikrCounts((prev) => ({ ...prev, [id]: next }));
    if (next >= target) {
      triggerHaptic([25, 40, 25]);
      onMarkDhikrDone(id);
    } else {
      triggerHaptic(12);
    }
  };

  const statusSubtitle = !user
    ? syncStatus === 'offline'
      ? 'وضع عدم الاتصال: عدّاد التسبيح والأذكار يعمل ويُحفظ محلياً على جهازك.'
      : 'سجّل الدخول بحساب Google لمزامنة عدّاد التسبيح والأذكار بين هاتفك وحاسوبك.'
    : syncStatus === 'pending'
      ? `تغييراتك محفوظة محلياً بدون إنترنت (${user.email}) — ستتم المزامنة تلقائياً فور عودة الاتصال.`
      : syncStatus === 'offline'
        ? `وضع عدم الاتصال (${user.email}) — يمكنك التسبيح وحفظ أذكارك بدون إنترنت.`
        : syncStatus === 'syncing'
          ? `جارٍ مزامنة عدّاد تسبيحك وأذكارك مع حسابك (${user.email})...`
          : syncStatus === 'error'
            ? `تعذرت المزامنة مؤقتاً (${user.email}) — بياناتك محفوظة على جهازك.`
            : `عدّاد تسبيحك وأذكارك متزامن مع حسابك (${user.email}) ✓`;

  return (
    <section className="space-y-5">
      {/* Top Mode Switcher + Cloud Sync Strip */}
      <div className="rounded-3xl bg-gradient-to-l from-[#0B4232] via-[#105440] to-[#083024] text-[#FFF9EC] p-4 sm:p-6 border border-[#D4A843]/60 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-amiri text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
              <RubStarIcon className="w-6 h-6 text-[#F4D992]" />
              الأذكار اليومية والمسبحة الإلكترونية
            </h1>
            <p className="text-xs sm:text-sm text-[#E5DFD0]/90 mt-0.5">
              {statusSubtitle}
            </p>
          </div>

          {!user ? (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4A843] hover:bg-[#E5BC5B] text-[#07291F] text-xs font-extrabold shadow-sm shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>مزامنة بـ Google</span>
            </button>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 ${
                syncStatus === 'pending' || syncStatus === 'offline'
                  ? 'bg-amber-400/15 border-amber-300/45 text-amber-100'
                  : syncStatus === 'error'
                    ? 'bg-red-500/20 border-red-300/45 text-red-100'
                    : 'bg-white/12 border-emerald-300/40 text-emerald-100'
              }`}
            >
              {syncStatus === 'pending' ? (
                <>
                  <CloudOff className="w-3.5 h-3.5" />
                  <span>محفوظ محلياً • بانتظار الاتصال</span>
                </>
              ) : syncStatus === 'offline' ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>وضع عدم الاتصال</span>
                </>
              ) : syncStatus === 'syncing' ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>جارٍ المزامنة...</span>
                </>
              ) : syncStatus === 'error' ? (
                <>
                  <CloudOff className="w-3.5 h-3.5" />
                  <span>تعذرت المزامنة</span>
                </>
              ) : (
                <>
                  <Cloud className="w-3.5 h-3.5" />
                  <span>متزامن ✓</span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Sub-tab Segmented Control */}
        <div className="grid grid-cols-2 gap-2 bg-black/20 p-1.5 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => setSubTab('tasbih')}
            aria-pressed={subTab === 'tasbih'}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
              subTab === 'tasbih'
                ? 'bg-[#D4A843] text-[#07291F] shadow-md'
                : 'text-[#FFF9EC]/85 hover:bg-white/10'
            }`}
          >
            <CircleDot className="w-4 h-4" />
            <span>المسبحة الإلكترونية</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('adhkar')}
            aria-pressed={subTab === 'adhkar'}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
              subTab === 'adhkar'
                ? 'bg-[#D4A843] text-[#07291F] shadow-md'
                : 'text-[#FFF9EC]/85 hover:bg-white/10'
            }`}
          >
            <BookHeart className="w-4 h-4" />
            <span>الأذكار اليومية ({spiritual.adhkarDoneIds.length}/{ADHKAR_LIST.length})</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: INTERACTIVE MOROCCAN TASBIH */}
      {subTab === 'tasbih' && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_19rem] gap-5 items-start">
          {/* Main Tactile Medallion Counter */}
          <div className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--border-ornate)] p-5 sm:p-8 shadow-md flex flex-col items-center text-center space-y-5">
            <div className="space-y-1">
              <p className="font-amiri text-2xl sm:text-3xl font-bold text-[var(--emerald-deep)] leading-relaxed">
                {activePhrase.textAr}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{activePhrase.subAr}</p>
            </div>

            {/* Giant Tactile Tap Button with Progress Ring */}
            <button
              type="button"
              onClick={handleTasbihTap}
              aria-label={`تسبيح: ${activePhrase.textAr} — العدد الحالي ${spiritual.tasbihCurrent}`}
              className="relative w-52 h-52 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-[#0F523E] via-[#0B4232] to-[#07291F] text-[#FFF9EC] shadow-[0_18px_45px_rgba(11,66,50,0.35)] active:scale-95 transition-transform flex flex-col items-center justify-center select-none cursor-pointer border-4 border-[#D4A843]/70"
            >
              <svg
                className="absolute inset-1.5 w-[calc(100%-0.75rem)] h-[calc(100%-0.75rem)] -rotate-90 pointer-events-none"
                viewBox="0 0 192 192"
                aria-hidden="true"
              >
                <circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(244, 217, 146, 0.18)"
                  strokeWidth="7"
                />
                <circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  fill="none"
                  stroke="#E5BC5B"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-150"
                />
              </svg>

              <span className="text-xs font-bold text-[#F4D992]/85">اضغط للتسبيح</span>
              <span className="font-mono text-5xl sm:text-6xl font-extrabold text-white tabular-nums my-1">
                {spiritual.tasbihCurrent}
              </span>
              <span className="text-xs font-bold text-[#F4D992]">
                الهدف: {spiritual.tasbihTarget} {completedRounds > 0 ? `• (${completedRounds} دورة)` : ''}
              </span>
            </button>

            {/* Target Presets & Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {TARGET_PRESETS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onSetTasbihTarget(t)}
                  aria-pressed={spiritual.tasbihTarget === t}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    spiritual.tasbihTarget === t
                      ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[#D4A843]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
                  }`}
                >
                  {t}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setHapticsEnabled((v) => !v)}
                aria-pressed={hapticsEnabled}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  hapticsEnabled
                    ? 'bg-[var(--gold-soft)] text-[var(--gold-primary)] border-[var(--border-ornate)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-muted)] border-[var(--border-subtle)]'
                }`}
              >
                <Vibrate className="w-3.5 h-3.5" />
                <span>اهتزاز</span>
              </button>

              <button
                type="button"
                onClick={onResetCurrentTasbih}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] hover:bg-red-500/15 hover:text-red-700 dark:hover:text-red-300 text-xs font-bold text-[var(--ink-secondary)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير</span>
              </button>
            </div>

            {/* Daily & Total Stats */}
            <div className="w-full grid grid-cols-2 gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
                <span className="block text-xs font-semibold text-[var(--ink-muted)]">تسبيحات اليوم</span>
                <span className="block font-mono text-2xl font-extrabold text-[var(--emerald-deep)] tabular-nums">
                  {spiritual.tasbihToday}
                </span>
              </div>
              <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
                <span className="block text-xs font-semibold text-[var(--ink-muted)]">المجموع الكلي</span>
                <span className="block font-mono text-2xl font-extrabold text-[var(--gold-primary)] tabular-nums">
                  {spiritual.tasbihTotal}
                </span>
              </div>
            </div>
          </div>

          {/* Phrase Picker Sidebar */}
          <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 shadow-sm space-y-2.5">
            <h2 className="text-sm font-extrabold text-[var(--emerald-deep)] flex items-center gap-1.5 pb-1 border-b border-[var(--border-subtle)]">
              <Sparkles className="w-4 h-4 text-[var(--gold-primary)]" />
              اختر صيغة الذكر
            </h2>
            <div className="space-y-1.5">
              {TASBIH_PHRASES.map((phrase) => {
                const active = phrase.id === activePhrase.id;
                return (
                  <button
                    key={phrase.id}
                    type="button"
                    onClick={() => onSelectTasbihPhrase(phrase.id, phrase.defaultTarget)}
                    className={`w-full text-start p-3 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[#D4A843] shadow-sm'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-amiri text-base font-bold leading-snug">{phrase.textAr}</span>
                      <span
                        className={`text-[0.68rem] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                          active
                            ? 'bg-[#D4A843] text-[#07291F]'
                            : 'bg-[var(--gold-soft)] text-[var(--gold-primary)]'
                        }`}
                      >
                        {phrase.defaultTarget}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DAILY ADHKAR */}
      {subTab === 'adhkar' && (
        <div className="space-y-4">
          {/* Category Pills */}
          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1">
            {DHIKR_CATEGORIES.map((cat) => {
              const active = dhikrCategory === cat.id;
              const itemsInCat = ADHKAR_LIST.filter((i) => i.category === cat.id);
              const doneInCat = itemsInCat.filter((i) => doneSet.has(i.id)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setDhikrCategory(cat.id)}
                  aria-pressed={active}
                  className={`shrink-0 px-4 py-2 rounded-2xl border text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[#D4A843] shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-ornate)] hover:border-[var(--gold-primary)]'
                  }`}
                >
                  <span>{cat.labelAr}</span>
                  <span
                    className={`text-[0.68rem] px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#D4A843] text-[#07291F]'
                        : doneInCat === itemsInCat.length
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {doneInCat}/{itemsInCat.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Category Progress & Reset */}
          <div className="flex items-center justify-between gap-2 px-1">
            <p className="text-xs font-bold text-[var(--ink-secondary)]">
              {DHIKR_CATEGORIES.find((c) => c.id === dhikrCategory)?.descAr} • منجز {categoryCompletedCount} من {categoryAdhkar.length}
            </p>
            {spiritual.adhkarDoneIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDhikrCounts({});
                  onResetAdhkarDay();
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-muted)] hover:text-red-600 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير أذكار اليوم</span>
              </button>
            )}
          </div>

          {/* Dhikr Cards */}
          <div className="space-y-3">
            {categoryAdhkar.map((item) => {
              const isDone = doneSet.has(item.id);
              const count = isDone ? item.targetCount : (dhikrCounts[item.id] ?? 0);
              const remaining = Math.max(0, item.targetCount - count);

              return (
                <div
                  key={item.id}
                  onClick={() => handleDhikrTap(item.id, item.targetCount)}
                  className={`rounded-3xl p-4 sm:p-6 border transition-all cursor-pointer select-none ${
                    isDone
                      ? 'bg-[var(--emerald-soft)]/55 border-[var(--emerald-rich)]/55 opacity-85'
                      : 'bg-[var(--bg-surface)] border-[var(--border-ornate)] hover:border-[var(--gold-primary)] shadow-sm active:scale-[0.99]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs sm:text-sm font-extrabold text-[var(--emerald-deep)]">
                      {item.titleAr}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                        isDone
                          ? 'bg-[var(--emerald-deep)] text-[#F4D992]'
                          : 'bg-[var(--gold-soft)] text-[var(--gold-primary)] border border-[var(--border-ornate)]'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>تم ✓</span>
                        </>
                      ) : (
                        <span>
                          {count} / {item.targetCount} {remaining > 1 ? `(باقي ${remaining})` : ''}
                        </span>
                      )}
                    </span>
                  </div>

                  <p className="font-amiri text-xl sm:text-2xl leading-[2.1] text-[var(--ink-primary)] mb-3">
                    {item.textAr}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)] text-xs text-[var(--ink-secondary)]">
                    <span>{item.benefitAr}</span>
                    <span className="font-bold text-[var(--gold-primary)]">{item.sourceAr}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
