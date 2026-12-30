import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Flame,
  Trophy,
  Calendar,
  CheckCircle2,
  BookOpen,
  RotateCcw,
  Sparkles,
  Award,
  Cloud,
  CloudOff,
  WifiOff,
  RefreshCw,
  LogIn
} from 'lucide-react';
import { WARSH_HIZBS, WARSH_SURAHS } from '../data/warshMeta';
import type { DailyChallengeLog, SyncStatus } from '../types/quran';
import type { LastReadPosition } from '../hooks/useDailyChallenge';
import { RubStarIcon, toArabicDigits } from './Ornaments';

interface DailyChallengeViewProps {
  completedHizbs: Record<number, DailyChallengeLog>;
  stats: {
    completedCount: number;
    remainingCount: number;
    percent: number;
    todayCompleted: number[];
    isTodayDone: boolean;
    streak: number;
    suggestedHizb: number;
    estimatedFinishAr: string;
    khatmasCompleted: number;
  };
  user: User | null;
  syncStatus: SyncStatus;
  challengeLastRead: LastReadPosition | null;
  onJumpToChallengeResume: () => void;
  onSignIn: () => void;
  onOpenHizb: (hizb: number) => void;
  onToggleHizbComplete: (hizb: number) => void;
  onStartNewKhatma: () => void;
}

export const DailyChallengeView: React.FC<DailyChallengeViewProps> = ({
  completedHizbs,
  stats,
  user,
  syncStatus,
  challengeLastRead,
  onJumpToChallengeResume,
  onSignIn,
  onOpenHizb,
  onToggleHizbComplete,
  onStartNewKhatma
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const todayHizbMeta = WARSH_HIZBS[stats.suggestedHizb - 1];
  const todaySurahNames = todayHizbMeta.surahs
    .map((s) => WARSH_SURAHS[s - 1]?.nameAr)
    .filter(Boolean)
    .join(' • ');

  const savedChallengeSurah =
    challengeLastRead?.surah ? WARSH_SURAHS[challengeLastRead.surah - 1]?.nameAr : undefined;

  // Circular progress SVG geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stats.percent / 100) * circumference;

  const milestones = [
    { id: 'first', title: 'انطلاقة مباركة', desc: 'إتمام أول حزب', unlocked: stats.completedCount >= 1 },
    { id: 'week', title: 'ثبات أسبوع', desc: 'سلسلة 7 أيام متتالية', unlocked: stats.streak >= 7 },
    { id: 'quarter', title: 'ربع الختمة', desc: 'إتمام 15 حزباً', unlocked: stats.completedCount >= 15 },
    { id: 'half', title: 'نصف القرآن', desc: 'إتمام 30 حزباً', unlocked: stats.completedCount >= 30 },
    { id: 'threeq', title: 'ثلاثة أرباع', desc: 'إتمام 45 حزباً', unlocked: stats.completedCount >= 45 },
    {
      id: 'khatma',
      title: 'الختمة الكاملة',
      desc: 'إتمام 60 حزباً كاملاً',
      unlocked: stats.completedCount === 60 || stats.khatmasCompleted > 0
    }
  ];

  const isOfflineOrPending = syncStatus === 'offline' || syncStatus === 'pending';

  const syncTitle = !user
    ? syncStatus === 'offline'
      ? 'وضع عدم الاتصال — تقدمك محفوظ محلياً على جهازك'
      : 'مزامنة الختمة وموضع القراءة بين الهاتف والحاسوب'
    : syncStatus === 'pending'
      ? `محفوظ محلياً بدون إنترنت (${user.email})`
      : syncStatus === 'offline'
        ? `وضع عدم الاتصال (${user.email})`
        : syncStatus === 'syncing'
          ? `جارٍ مزامنة التغييرات... (${user.email})`
          : syncStatus === 'error'
            ? `تعذرت المزامنة مؤقتاً (${user.email})`
            : `المزامنة الفورية مفعّلة (${user.email}) ✓`;

  const syncSubtitle = !user
    ? syncStatus === 'offline'
      ? 'يمكنك القراءة وتسجيل الأحزاب بدون إنترنت، ثم تسجيل الدخول بـ Google للمزامنة عند عودة الاتصال.'
      : 'سجّل الدخول بحساب Google لحفظ وردك اليومي وعلاماتك ومتابعتها من أي جهاز.'
    : syncStatus === 'pending'
      ? 'تغييراتك محفوظة بأمان على جهازك وستتم مزامنتها تلقائياً مع بقية أجهزتك فور عودة الاتصال.'
      : syncStatus === 'offline'
        ? 'يمكنك مواصلة الختمة وتسجيل الأحزاب بدون إنترنت، وسيتم حفظ كل شيء ومزامنته تلقائياً عند العودة.'
        : syncStatus === 'syncing'
          ? 'يتم الآن إرسال آخر التحديثات وتوحيد تقدمك بين الهاتف والحاسوب...'
          : syncStatus === 'error'
            ? 'بياناتك محفوظة على جهازك وستُعاد محاولة المزامنة تلقائياً فور استقرار الاتصال.'
            : 'تقدمك في الـ 60 حزباً وآخر آية محفوظة يتحدثان لحظياً على جميع أجهزتك.';

  return (
    <section className="space-y-5">
      {/* Multi-Device Sync Banner */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isOfflineOrPending
                ? 'bg-[var(--gold-soft)] text-[var(--gold-primary)]'
                : syncStatus === 'error'
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                  : 'bg-[var(--emerald-soft)] text-[var(--emerald-deep)]'
            }`}
          >
            {syncStatus === 'pending' ? (
              <CloudOff className="w-4 h-4" />
            ) : syncStatus === 'offline' ? (
              <WifiOff className="w-4 h-4" />
            ) : syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : syncStatus === 'error' ? (
              <CloudOff className="w-4 h-4" />
            ) : (
              <Cloud className="w-4 h-4" />
            )}
          </div>
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-[var(--emerald-deep)]">
              {syncTitle}
            </p>
            <p className="text-[0.72rem] text-[var(--ink-secondary)]">
              {syncSubtitle}
            </p>
          </div>
        </div>
        {!user && (
          <button
            type="button"
            onClick={onSignIn}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] text-xs font-extrabold shadow-sm shrink-0 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5 text-[#F4D992]" />
            <span>تسجيل الدخول بـ Google</span>
          </button>
        )}
      </div>

      {/* Hero Banner — Today's 1-Hizb Challenge */}
      <div className="relative rounded-3xl bg-gradient-to-bl from-[#0B4232] via-[#105440] to-[#07291F] text-[#FFF9EC] p-6 sm:p-8 border-2 border-[#D4A843]/70 shadow-xl overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4A843]/20 border border-[#E7C26B]/55 text-xs font-extrabold text-[#F4D992]">
              <Flame className="w-4 h-4" />
              <span>تحدي الختمة في 60 يوماً — حزب واحد كل يوم</span>
            </div>

            <h1 className="font-amiri text-3xl sm:text-4xl font-bold leading-snug text-white">
              {stats.completedCount === 60
                ? 'هنيئاً لك! أتممت ختمة القرآن الكريم كاملة (60 حزباً)'
                : stats.isTodayDone
                  ? `أحسنت! أنجزت ورد اليوم (${stats.todayCompleted.map((n) => `الحزب ${toArabicDigits(n)}`).join('، ')})`
                  : `وردك اليوم: الحزب ${toArabicDigits(stats.suggestedHizb)} من 60`}
            </h1>

            <p className="text-sm sm:text-base text-[#E6DFCE]/90 max-w-2xl">
              {stats.completedCount === 60
                ? 'تقبّل الله منك هذه الختمة المباركة وجعل القرآن ربيع قلبك ونور صدرك. يمكنك البدء في ختمة جديدة في أي وقت.'
                : `يضم الحزب ${toArabicDigits(stats.suggestedHizb)}: ${todaySurahNames} (الجزء ${toArabicDigits(todayHizbMeta.juz)} • ${toArabicDigits(todayHizbMeta.ayahCount)} آية — نحو 15 دقيقة من التلاوة المتدبرة).`}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {stats.completedCount < 60 ? (
                <>
                  {challengeLastRead?.ayahId && (
                    <button
                      type="button"
                      onClick={onJumpToChallengeResume}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D4A843] hover:bg-[#E5BC5B] text-[#07291F] font-extrabold text-sm shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
                    >
                      <Flame className="w-4 h-4" />
                      <span>
                        متابعة من آخر آية في التحدي (الحزب {toArabicDigits(challengeLastRead.hizb)}
                        {savedChallengeSurah && challengeLastRead.ayahNo
                          ? ` • ${savedChallengeSurah} ${toArabicDigits(challengeLastRead.ayahNo)}`
                          : ''}
                        )
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenHizb(stats.suggestedHizb)}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-sm transition-transform hover:scale-[1.02] cursor-pointer ${
                      challengeLastRead?.ayahId
                        ? 'bg-white/14 hover:bg-white/22 border border-[#E7C26B]/55 text-white'
                        : 'bg-[#D4A843] hover:bg-[#E5BC5B] text-[#07291F] shadow-lg'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>
                      {stats.isTodayDone
                        ? `واصل نحو الحزب ${toArabicDigits(stats.suggestedHizb)}`
                        : `ابدأ قراءة الحزب ${toArabicDigits(stats.suggestedHizb)} الآن`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleHizbComplete(stats.suggestedHizb)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/12 hover:bg-white/20 border border-[#E7C26B]/55 text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F4D992]" />
                    <span>تحديد الحزب {toArabicDigits(stats.suggestedHizb)} كمقروء ✓</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onStartNewKhatma}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D4A843] hover:bg-[#E5BC5B] text-[#07291F] font-extrabold text-sm shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>ابدأ ختمة جديدة (60 حزباً)</span>
                </button>
              )}
            </div>
          </div>

          {/* Illuminated Circular Progress Ring */}
          <div className="flex flex-col items-center justify-center bg-black/20 rounded-3xl p-5 border border-[#E7C26B]/35 min-w-[11rem]">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 132 132" aria-hidden="true">
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="rgba(244, 217, 146, 0.18)"
                  strokeWidth="10"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="#E5BC5B"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-amiri text-3xl font-bold text-[#F4D992]">
                  {toArabicDigits(stats.percent)}%
                </span>
                <span className="text-xs font-bold text-[#E6DFCE]">
                  {toArabicDigits(stats.completedCount)} / 60 حزباً
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#F4D992] mt-2">
              المتبقي: {toArabicDigits(stats.remainingCount)} حزباً
            </span>
          </div>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 flex items-center gap-3.5 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-[var(--gold-soft)] text-[var(--gold-primary)] flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">السلسلة اليومية</span>
            <span className="block font-amiri text-2xl font-bold text-[var(--ink-primary)]">
              {toArabicDigits(stats.streak)} يوم
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 flex items-center gap-3.5 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald-deep)] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">حالة ورد اليوم</span>
            <span className="block font-bold text-base text-[var(--emerald-deep)]">
              {stats.isTodayDone ? 'مُنجَز بحمد الله ✓' : 'في انتظار التلاوة'}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 flex items-center gap-3.5 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-[var(--gold-soft)] text-[var(--gold-primary)] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">تاريخ الختمة المتوقع</span>
            <span className="block font-bold text-sm sm:text-base text-[var(--ink-primary)]">
              {stats.remainingCount === 0 ? 'مكتملة!' : stats.estimatedFinishAr}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 flex items-center gap-3.5 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald-deep)] flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">الختمات المكتملة</span>
            <span className="block font-amiri text-2xl font-bold text-[var(--ink-primary)]">
              {toArabicDigits(stats.khatmasCompleted)}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive 60-Day / 60-Hizb Board */}
      <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-amiri text-2xl font-bold text-[var(--emerald-deep)] flex items-center gap-2">
              <RubStarIcon className="w-5 h-5 text-[var(--gold-primary)]" />
              لوحة التحدي: 60 حزباً في 60 يوماً
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              اضغط على أي حزب لفتحه وقراءته، أو اضغط علامة (✓) لتسجيل إنجازه مباشرة.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[var(--emerald-deep)] inline-block" />
              منجز
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[var(--gold-primary)] inline-block" />
              ورد اليوم
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[var(--bg-subtle)] border border-[var(--border-ornate)] inline-block" />
              متبقي
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-1.5 sm:gap-2">
          {WARSH_HIZBS.map((h) => {
            const done = Boolean(completedHizbs[h.number]);
            const isTarget = !done && stats.suggestedHizb === h.number;
            const firstSurah = WARSH_SURAHS[h.startSurah - 1]?.nameAr ?? '';
            return (
              <div
                key={h.number}
                className={`relative rounded-2xl border p-2 text-center transition-all flex flex-col items-center justify-between gap-1 ${
                  done
                    ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[#D4A843]/80 shadow-sm'
                    : isTarget
                      ? 'bg-[var(--gold-soft)] text-[var(--ink-primary)] border-[var(--gold-primary)] today-hizb-pulse'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenHizb(h.number)}
                  className="w-full flex flex-col items-center cursor-pointer"
                  aria-label={`فتح الحزب ${h.number} (${firstSurah})`}
                >
                  <span
                    className={`text-[0.65rem] font-bold ${
                      done ? 'text-[#F4D992]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    اليوم {toArabicDigits(h.number)}
                  </span>
                  <span className="font-amiri text-xl font-bold leading-tight">
                    {toArabicDigits(h.number)}
                  </span>
                  <span
                    className={`text-[0.65rem] truncate max-w-full ${
                      done ? 'text-emerald-100/90' : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    {firstSurah}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleHizbComplete(h.number)}
                  aria-pressed={done}
                  aria-label={done ? `إلغاء إتمام الحزب ${h.number}` : `تسجيل إتمام الحزب ${h.number}`}
                  className={`w-full py-0.5 rounded-lg text-[0.65rem] font-extrabold transition-colors cursor-pointer ${
                    done
                      ? 'bg-white/15 hover:bg-white/25 text-[#F4D992]'
                      : 'bg-[var(--bg-subtle)] hover:bg-[var(--emerald-soft)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)]'
                  }`}
                >
                  {done ? '✓ تم' : 'تسجيل'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements & Reset Section */}
      <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-amiri text-xl font-bold text-[var(--emerald-deep)] flex items-center gap-2">
            <Award className="w-5 h-5 text-[var(--gold-primary)]" />
            أوسمة الهمة والختمة
          </h2>

          {stats.completedCount > 0 && (
            <div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-muted)] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بدء ختمة جديدة</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--ink-secondary)]">تأكيد تصفير التقدم؟</span>
                  <button
                    type="button"
                    onClick={() => {
                      onStartNewKhatma();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                  >
                    نعم، ابدأ من جديد
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-primary)] text-xs font-bold cursor-pointer"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl p-3 border text-center transition-all ${
                m.unlocked
                  ? 'bg-[var(--gold-soft)] border-[var(--gold-primary)] shadow-sm'
                  : 'bg-[var(--bg-elevated)]/50 border-[var(--border-subtle)] opacity-60'
              }`}
            >
              <div
                className={`w-9 h-9 mx-auto mb-1.5 rounded-full flex items-center justify-center ${
                  m.unlocked
                    ? 'bg-[var(--emerald-deep)] text-[#F4D992]'
                    : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                }`}
              >
                <Trophy className="w-4 h-4" />
              </div>
              <span className="block text-xs font-extrabold text-[var(--ink-primary)]">{m.title}</span>
              <span className="block text-[0.68rem] text-[var(--ink-secondary)] mt-0.5">{m.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
