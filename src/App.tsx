import React, { useState, useMemo, useCallback, useEffect, useRef, lazy, Suspense } from 'react';
import { Bell, CheckCircle2, X } from 'lucide-react';
import type { AppTab, SyncStatus } from './types/quran';
import { useTheme } from './hooks/useTheme';
import { useWarshData } from './hooks/useWarshData';
import { useDailyChallenge } from './hooks/useDailyChallenge';
import { useSpiritualSync } from './hooks/useSpiritualSync';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { usePwaInstall } from './hooks/usePwaInstall';
import { useWakeLock } from './hooks/useWakeLock';
import { usePrayerNotifications } from './hooks/usePrayerNotifications';
import { Header } from './components/Header';
import { MushafReader } from './components/MushafReader';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { RubStarIcon, toArabicDigits } from './components/Ornaments';

// Code-split secondary views so initial Mushaf load stays fast on mobile 4G
const HizbGrid = lazy(() =>
  import('./components/HizbGrid').then((m) => ({ default: m.HizbGrid }))
);
const SurahIndex = lazy(() =>
  import('./components/SurahIndex').then((m) => ({ default: m.SurahIndex }))
);
const DailyChallengeView = lazy(() =>
  import('./components/DailyChallengeView').then((m) => ({ default: m.DailyChallengeView }))
);
const PrayerTimesView = lazy(() =>
  import('./components/PrayerTimesView').then((m) => ({ default: m.PrayerTimesView }))
);
const AdhkarTasbihView = lazy(() =>
  import('./components/AdhkarTasbihView').then((m) => ({ default: m.AdhkarTasbihView }))
);
const SearchDialog = lazy(() =>
  import('./components/SearchDialog').then((m) => ({ default: m.SearchDialog }))
);

const CURRENT_HIZB_STORAGE_KEY = 'mushaf_current_hizb_v1';

function loadInitialHizb(): number {
  try {
    const raw = Number(localStorage.getItem(CURRENT_HIZB_STORAGE_KEY));
    if (Number.isInteger(raw) && raw >= 1 && raw <= 60) return raw;
  } catch {
    // Ignore storage errors
  }
  return 1;
}

const TabLoadingFallback: React.FC = () => (
  <div className="py-20 text-center space-y-2.5">
    <RubStarIcon className="w-10 h-10 mx-auto text-[var(--gold-primary)] animate-spin" />
    <p className="font-amiri text-lg text-[var(--emerald-deep)]">جارٍ التحميل...</p>
  </div>
);

export function App() {
  useWakeLock(true);
  const { resolvedTheme, toggleTheme } = useTheme();
  const { canInstall, promptInstall } = usePwaInstall();
  const { byHizb, bySurah, byId, loading, error, searchAyahs } = useWarshData();
  const {
    user,
    authReady,
    initialLoaded,
    isOnline,
    hasPendingWrites,
    authNotice,
    dismissAuthNotice,
    syncStatus,
    handleSignIn,
    handleSignOut,
    challenge,
    stats,
    bookmarks,
    bookmarkSet,
    lastRead,
    challengeLastRead,
    settings,
    syncedReciterId,
    toggleHizbComplete,
    startNewKhatma,
    toggleBookmark,
    saveRegularResumeAyah,
    saveChallengeResumeAyah,
    saveLastRead,
    updateSettings,
    saveSyncedReciterId
  } = useDailyChallenge();

  const {
    spiritual,
    pendingSync: spiritualPending,
    hasSyncError: spiritualSyncError,
    incrementTasbih,
    resetCurrentTasbih,
    selectTasbihPhrase,
    setTasbihTarget,
    markDhikrDone,
    resetAdhkarDay,
    updatePrayerLocation,
    updatePrayerMethod
  } = useSpiritualSync(user);

  const prayerNotifications = usePrayerNotifications({
    cityName: spiritual.prayerCityName,
    lat: spiritual.prayerLat,
    lng: spiritual.prayerLng,
    method: spiritual.prayerMethod
  });

  const combinedSyncStatus: SyncStatus = useMemo(() => {
    if (!user) return isOnline ? 'idle' : 'offline';
    if (syncStatus === 'error' || spiritualSyncError) return 'error';
    if (!isOnline) {
      return hasPendingWrites || spiritualPending ? 'pending' : 'offline';
    }
    if (hasPendingWrites || spiritualPending || syncStatus === 'syncing') {
      return 'syncing';
    }
    return 'synced';
  }, [user, isOnline, syncStatus, spiritualSyncError, hasPendingWrites, spiritualPending]);

  const [reconnectedToast, setReconnectedToast] = useState(false);
  const wasOfflineRef = useRef(false);

  useEffect(() => {
    if (!isOnline) {
      wasOfflineRef.current = true;
      return;
    }
    if (wasOfflineRef.current && isOnline) {
      if (!user) {
        wasOfflineRef.current = false;
        return;
      }
      if (combinedSyncStatus === 'synced') {
        wasOfflineRef.current = false;
        setReconnectedToast(true);
      }
    }
  }, [isOnline, user, combinedSyncStatus]);

  useEffect(() => {
    if (!reconnectedToast) return;
    const timer = window.setTimeout(() => setReconnectedToast(false), 3800);
    return () => window.clearTimeout(timer);
  }, [reconnectedToast]);

  const [activeTab, setActiveTab] = useState<AppTab>('reader');
  const [chromeVisible, setChromeVisible] = useState(false);
  const [currentHizb, setCurrentHizb] = useState<number>(() => loadInitialHizb());
  const [targetAyah, setTargetAyah] = useState<{ ayahId: number; nonce: number } | null>(null);
  const jumpNonceRef = useRef<number>(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const lastAppliedStartupKeyRef = useRef<string>('');
  const userHasNavigatedRef = useRef<boolean>(false);

  const requestJumpToAyah = useCallback((ayahId: number) => {
    jumpNonceRef.current += 1;
    setTargetAyah({ ayahId, nonce: jumpNonceRef.current });
  }, []);

  const handleClearTargetAyah = useCallback(() => {
    setTargetAyah(null);
  }, []);

  const currentHizbAyahs = useMemo(() => byHizb.get(currentHizb) ?? [], [byHizb, currentHizb]);

  // Smart startup opening rule (works for signed-in cloud sync, offline cache, and guest mode):
  // - If the most recent Hizb validation (`completedAt`) is newer than the most recent bookmark (`savedAt`),
  //   open directly at the start of the next uncompleted Challenge Hizb (`stats.suggestedHizb`).
  // - Otherwise, open on the most recent bookmark (Challenge or Regular) and jump to that exact verse.
  // Never hijacks navigation once the user has interacted in the current session.
  useEffect(() => {
    if (loading || !authReady) return;
    if (user && !initialLoaded) return;
    if (userHasNavigatedRef.current) return;

    const regTs = lastRead.ayahId && lastRead.savedAt ? lastRead.savedAt : '';
    const chTs = challengeLastRead?.ayahId && challengeLastRead.savedAt ? challengeLastRead.savedAt : '';
    const latestBookmark = chTs && (!regTs || chTs >= regTs)
      ? challengeLastRead
      : regTs
        ? lastRead
        : null;
    const latestBookmarkTs = latestBookmark?.savedAt || '';

    let latestCompletionTs = '';
    for (const log of Object.values(challenge.completedHizbs)) {
      if (log?.completedAt && log.completedAt > latestCompletionTs) {
        latestCompletionTs = log.completedAt;
      }
    }

    const sessionId = user?.uid ?? 'guest';
    if (latestCompletionTs && (!latestBookmarkTs || latestCompletionTs > latestBookmarkTs)) {
      const decisionKey = `${sessionId}:next-hizb:${stats.suggestedHizb}:${latestCompletionTs}`;
      if (lastAppliedStartupKeyRef.current === decisionKey) return;
      lastAppliedStartupKeyRef.current = decisionKey;

      const targetHizb = Math.max(1, Math.min(60, stats.suggestedHizb));
      setCurrentHizb(targetHizb);
      setTargetAyah(null);
      try {
        localStorage.setItem(CURRENT_HIZB_STORAGE_KEY, String(targetHizb));
      } catch {
        // Ignore
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (latestBookmark?.ayahId && latestBookmarkTs) {
      const decisionKey = `${sessionId}:bookmark:${latestBookmark.hizb}:${latestBookmark.ayahId}:${latestBookmarkTs}`;
      if (lastAppliedStartupKeyRef.current === decisionKey) return;
      lastAppliedStartupKeyRef.current = decisionKey;

      if (latestBookmark.hizb >= 1 && latestBookmark.hizb <= 60) {
        setCurrentHizb(latestBookmark.hizb);
        try {
          localStorage.setItem(CURRENT_HIZB_STORAGE_KEY, String(latestBookmark.hizb));
        } catch {
          // Ignore
        }
      }
      requestJumpToAyah(latestBookmark.ayahId);
    }
  }, [
    loading,
    authReady,
    initialLoaded,
    user,
    lastRead,
    challengeLastRead,
    challenge.completedHizbs,
    stats.suggestedHizb,
    requestJumpToAyah
  ]);

  const handleChangeHizb = useCallback(
    (hizb: number) => {
      userHasNavigatedRef.current = true;
      const clamped = Math.max(1, Math.min(60, hizb));
      setCurrentHizb(clamped);
      try {
        localStorage.setItem(CURRENT_HIZB_STORAGE_KEY, String(clamped));
      } catch {
        // Ignore
      }
      saveLastRead(clamped);
    },
    [saveLastRead]
  );

  const handleToggleHizbComplete = useCallback(
    (hizb: number) => {
      userHasNavigatedRef.current = true;
      toggleHizbComplete(hizb);
    },
    [toggleHizbComplete]
  );

  const audio = useAudioPlayer(
    currentHizbAyahs,
    bySurah,
    currentHizb,
    syncedReciterId,
    saveSyncedReciterId
  );

  useEffect(() => {
    const titles: Record<AppTab, string> = {
      reader: `الحزب ${toArabicDigits(currentHizb)} | المصحف المغربي برواية ورش`,
      hizbs: 'فهرس الأحزاب الستين | المصحف المغربي برواية ورش',
      surahs: 'فهرس السور الكريمة | المصحف المغربي برواية ورش',
      challenge: 'تحدي حزب كل يوم | المصحف المغربي برواية ورش',
      prayer: 'مواقيت الصلاة والقبلة | المصحف المغربي برواية ورش',
      adhkar: 'الأذكار والمسبحة الإلكترونية | المصحف المغربي برواية ورش'
    };
    document.title = titles[activeTab];
  }, [activeTab, currentHizb]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectTab = useCallback((tab: AppTab) => {
    userHasNavigatedRef.current = true;
    setActiveTab(tab);
    setChromeVisible(tab !== 'reader');
  }, []);

  const handleJumpToHizbOrAyah = useCallback(
    (hizb: number, ayahId?: number) => {
      userHasNavigatedRef.current = true;
      handleChangeHizb(hizb);
      if (ayahId) {
        requestJumpToAyah(ayahId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTab('reader');
      setChromeVisible(false);
    },
    [handleChangeHizb, requestJumpToAyah]
  );

  const handleJumpToRegularResume = useCallback(() => {
    if (!lastRead.ayahId) return;
    handleJumpToHizbOrAyah(lastRead.hizb, lastRead.ayahId);
  }, [lastRead.hizb, lastRead.ayahId, handleJumpToHizbOrAyah]);

  const handleJumpToChallengeResume = useCallback(() => {
    if (!challengeLastRead?.ayahId) return;
    handleJumpToHizbOrAyah(challengeLastRead.hizb, challengeLastRead.ayahId);
  }, [challengeLastRead, handleJumpToHizbOrAyah]);

  // Trigger audio.playSurah SYNCHRONOUSLY inside user click gesture (fixes iOS Safari NotAllowedError!)
  const handlePlaySurahFromIndex = useCallback(
    (surahNumber: number, hizb: number, startAyahId: number) => {
      audio.playSurah(surahNumber);
      handleJumpToHizbOrAyah(hizb, startAyahId);
    },
    [handleJumpToHizbOrAyah, audio]
  );

  const activeAyah = audio.activeAyahId ? byId.get(audio.activeAyahId) ?? null : null;
  const isReaderTab = activeTab === 'reader';
  const showFloatingChrome = isReaderTab ? chromeVisible : true;

  const [headerPopoverOpen, setHeaderPopoverOpen] = useState(false);
  const [audioDrawerOpen, setAudioDrawerOpen] = useState(false);
  const [chromeActivityTick, setChromeActivityTick] = useState(0);

  const handleChromeInteraction = useCallback(() => {
    setChromeActivityTick((t) => t + 1);
  }, []);

  // Auto-hide Header, Hizb overlay bar, and Audio footer trigger after 4.5s of inactivity
  // (or on deliberate reading scroll) while pausing whenever any popover, drawer, or search is open.
  useEffect(() => {
    if (!isReaderTab || !chromeVisible) return;
    if (headerPopoverOpen || audioDrawerOpen || searchOpen) return;

    const timerId = window.setTimeout(() => {
      setChromeVisible(false);
    }, 4500);

    const startScrollY = window.scrollY;
    const graceUntil = Date.now() + 350;
    const handleScroll = () => {
      if (Date.now() < graceUntil) return;
      if (Math.abs(window.scrollY - startScrollY) > 28) {
        setChromeVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isReaderTab, chromeVisible, headerPopoverOpen, audioDrawerOpen, searchOpen, chromeActivityTick]);

  return (
    <div className={`min-h-screen flex flex-col ${isReaderTab ? 'pb-3' : 'pb-16 sm:pb-12'}`}>
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        currentHizb={currentHizb}
        streak={stats.streak}
        isTodayDone={stats.isTodayDone}
        completedCount={stats.completedCount}
        resolvedTheme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        settings={settings}
        onUpdateSettings={updateSettings}
        bookmarks={bookmarks}
        regularLastRead={lastRead}
        challengeLastRead={challengeLastRead}
        onJumpToAyah={handleJumpToHizbOrAyah}
        user={user}
        syncStatus={combinedSyncStatus}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        canInstallPwa={canInstall}
        onInstallPwa={promptInstall}
        immersiveMode={isReaderTab}
        visible={showFloatingChrome}
        onPopoverOpenChange={setHeaderPopoverOpen}
        onChromeInteraction={handleChromeInteraction}
      />

      {reconnectedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 inset-x-3 z-50 pointer-events-none flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--emerald-deep)] text-[#FFF9EC] border border-[#D4A843]/80 shadow-xl text-xs sm:text-sm font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#F4D992] shrink-0" />
            <span>عاد الاتصال — تمت مزامنة بياناتك بين أجهزتك تلقائياً ✓</span>
          </div>
        </div>
      )}

      {prayerNotifications.activeAlert && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 inset-x-3 z-50 pointer-events-none flex justify-center"
        >
          <div className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0B4232]/96 text-[#FFF9EC] border border-[#D4A843] shadow-2xl backdrop-blur-md max-w-md">
            <span className="w-8 h-8 rounded-xl bg-[#D4A843]/20 border border-[#E7C26B]/60 flex items-center justify-center text-[#F4D992] shrink-0">
              <Bell className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-extrabold text-white truncate">
                {prayerNotifications.activeAlert.nameAr === 'تجربة تنبيه الأذان'
                  ? 'تنبيه أذان هادئ ✓'
                  : `حان وقت صلاة ${prayerNotifications.activeAlert.nameAr}`}
              </p>
              <p className="text-[0.7rem] text-[#E6DFCE]/90 truncate">
                {prayerNotifications.activeAlert.cityName} • {prayerNotifications.activeAlert.timeText}
              </p>
            </div>
            <button
              type="button"
              onClick={prayerNotifications.dismissAlert}
              aria-label="إغلاق تنبيه الصلاة"
              className="p-1.5 rounded-lg bg-white/12 hover:bg-white/22 text-white cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {authNotice && (
        <div
          role="alert"
          className="fixed top-4 inset-x-3 sm:inset-x-auto sm:start-1/2 sm:-translate-x-1/2 z-50 sm:max-w-md w-auto rounded-2xl bg-[var(--bg-elevated)] border-2 border-[var(--gold-primary)] shadow-2xl p-4 space-y-2.5"
        >
          <p className="text-xs sm:text-sm font-bold text-[var(--ink-primary)]">
            {authNotice.message}
          </p>
          <div className="flex items-center justify-between gap-2">
            {authNotice.standaloneUrl && (
              <a
                href={authNotice.standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--emerald-deep)] text-white text-xs font-extrabold"
              >
                فتح في المتصفح لتسجيل الدخول
              </a>
            )}
            <button
              type="button"
              onClick={dismissAuthNotice}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--ink-secondary)] cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      <main
        id="main-content"
        className={`flex-1 w-full max-w-6xl mx-auto ${
          isReaderTab ? 'px-1.5 sm:px-5 py-2 sm:py-4' : 'px-2 sm:px-5 py-3 sm:py-7'
        }`}
      >
        {activeTab === 'reader' && (
          <MushafReader
            currentHizb={currentHizb}
            ayahs={currentHizbAyahs}
            bySurah={bySurah}
            loading={loading}
            error={error}
            settings={settings}
            activeAyahId={audio.activeAyahId}
            isPlaying={audio.isPlaying}
            reciter={audio.reciter}
            bookmarkSet={bookmarkSet}
            savedRegularAyahId={lastRead.ayahId}
            savedRegularHizb={lastRead.hizb}
            savedChallengeAyahId={challengeLastRead?.ayahId}
            savedChallengeHizb={challengeLastRead?.hizb}
            isHizbCompleted={Boolean(challenge.completedHizbs[currentHizb])}
            isSuggestedToday={stats.suggestedHizb === currentHizb}
            chromeVisible={chromeVisible}
            targetAyah={targetAyah}
            onClearTargetAyah={handleClearTargetAyah}
            onToggleChrome={() => setChromeVisible((v) => !v)}
            onHideChrome={() => setChromeVisible(false)}
            onChromeInteraction={handleChromeInteraction}
            onChangeHizb={handleChangeHizb}
            onJumpToRegularResume={handleJumpToRegularResume}
            onJumpToChallengeResume={handleJumpToChallengeResume}
            onOpenHizbGrid={() => handleSelectTab('hizbs')}
            onPlayAyah={audio.playFromAyah}
            onTogglePlay={audio.togglePlay}
            onToggleBookmark={toggleBookmark}
            onSaveRegularResumeAyah={(ayah) => {
              userHasNavigatedRef.current = true;
              saveRegularResumeAyah(ayah);
            }}
            onSaveChallengeResumeAyah={(ayah) => {
              userHasNavigatedRef.current = true;
              saveChallengeResumeAyah(ayah);
            }}
            onToggleHizbComplete={handleToggleHizbComplete}
          />
        )}

        <Suspense fallback={<TabLoadingFallback />}>
          {activeTab === 'hizbs' && (
            <HizbGrid
              currentHizb={currentHizb}
              completedHizbs={challenge.completedHizbs}
              suggestedHizb={stats.suggestedHizb}
              onSelectHizb={handleJumpToHizbOrAyah}
              onToggleHizbComplete={handleToggleHizbComplete}
            />
          )}

          {activeTab === 'surahs' && (
            <SurahIndex
              onOpenSurah={handleJumpToHizbOrAyah}
              onPlaySurah={handlePlaySurahFromIndex}
            />
          )}

          {activeTab === 'challenge' && (
            <DailyChallengeView
              completedHizbs={challenge.completedHizbs}
              stats={stats}
              user={user}
              syncStatus={combinedSyncStatus}
              challengeLastRead={challengeLastRead}
              onJumpToChallengeResume={handleJumpToChallengeResume}
              onSignIn={handleSignIn}
              onOpenHizb={(h) => handleJumpToHizbOrAyah(h)}
              onToggleHizbComplete={handleToggleHizbComplete}
              onStartNewKhatma={startNewKhatma}
            />
          )}

          {activeTab === 'prayer' && (
            <PrayerTimesView
              cityName={spiritual.prayerCityName}
              lat={spiritual.prayerLat}
              lng={spiritual.prayerLng}
              method={spiritual.prayerMethod}
              notifications={prayerNotifications}
              onUpdateLocation={updatePrayerLocation}
              onUpdateMethod={updatePrayerMethod}
            />
          )}

          {activeTab === 'adhkar' && (
            <AdhkarTasbihView
              spiritual={spiritual}
              user={user}
              syncStatus={combinedSyncStatus}
              onSignIn={handleSignIn}
              onIncrementTasbih={incrementTasbih}
              onResetCurrentTasbih={resetCurrentTasbih}
              onSelectTasbihPhrase={selectTasbihPhrase}
              onSetTasbihTarget={setTasbihTarget}
              onMarkDhikrDone={markDhikrDone}
              onResetAdhkarDay={resetAdhkarDay}
            />
          )}
        </Suspense>
      </main>

      <AudioPlayerBar
        reciter={audio.reciter}
        onSelectReciter={audio.setReciter}
        isPlaying={audio.isPlaying}
        isBuffering={audio.isBuffering}
        timingReady={audio.timingReady}
        chromeVisible={showFloatingChrome}
        activeAyah={activeAyah}
        activeSurahNumber={audio.activeSurahNumber}
        currentHizb={currentHizb}
        currentTime={audio.currentTime}
        duration={audio.duration}
        progressPercent={audio.progressPercent}
        ayahProgress={audio.ayahProgress}
        hizbAyahIndex={audio.hizbAyahIndex}
        hizbAyahTotal={audio.hizbAyahTotal}
        playbackRate={audio.playbackRate}
        repeatAyah={audio.repeatAyah}
        audioError={audio.audioError}
        offlineAudioSupported={audio.offlineAudioSupported}
        isHizbCached={audio.isHizbCached}
        downloadingAudio={audio.downloadingAudio}
        downloadProgress={audio.downloadProgress}
        onDownloadHizbAudio={audio.downloadCurrentHizbAudio}
        onClearHizbAudio={audio.clearCurrentHizbAudio}
        settings={settings}
        onUpdateSettings={updateSettings}
        onTogglePlay={audio.togglePlay}
        onNext={audio.nextTrack}
        onPrev={audio.prevTrack}
        onSeek={audio.seekTo}
        onCycleSpeed={audio.cyclePlaybackRate}
        onToggleRepeat={() => audio.setRepeatAyah((r) => !r)}
        onDrawerOpenChange={setAudioDrawerOpen}
        onChromeInteraction={handleChromeInteraction}
      />

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchDialog
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            searchAyahs={searchAyahs}
            onSelectAyah={handleJumpToHizbOrAyah}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
