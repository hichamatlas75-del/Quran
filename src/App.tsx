import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import type { AppTab } from './types/quran';
import { useTheme } from './hooks/useTheme';
import { useWarshData } from './hooks/useWarshData';
import { useDailyChallenge } from './hooks/useDailyChallenge';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { Header } from './components/Header';
import { MushafReader } from './components/MushafReader';
import { HizbGrid } from './components/HizbGrid';
import { SurahIndex } from './components/SurahIndex';
import { DailyChallengeView } from './components/DailyChallengeView';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { SearchDialog } from './components/SearchDialog';
import { toArabicDigits } from './components/Ornaments';

export function App() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { byHizb, bySurah, byId, loading, error, searchAyahs } = useWarshData();
  const {
    challenge,
    stats,
    bookmarks,
    bookmarkSet,
    lastRead,
    settings,
    toggleHizbComplete,
    startNewKhatma,
    toggleBookmark,
    saveResumeAyah,
    saveLastRead,
    updateSettings
  } = useDailyChallenge();

  const [activeTab, setActiveTab] = useState<AppTab>('reader');
  // In Reader mode, chrome (Header + Hizb bar + bottom audio button) starts HIDDEN for pure unobstructed reading!
  const [chromeVisible, setChromeVisible] = useState(false);
  const [currentHizb, setCurrentHizb] = useState<number>(() =>
    lastRead.hizb >= 1 && lastRead.hizb <= 60 ? lastRead.hizb : 1
  );
  const [targetAyahId, setTargetAyahId] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const didAutoResumeRef = useRef(false);

  const currentHizbAyahs = useMemo(() => byHizb.get(currentHizb) ?? [], [byHizb, currentHizb]);

  // Automatically jump straight to the user's saved resume verse when opening the app
  useEffect(() => {
    if (!loading && !didAutoResumeRef.current && lastRead.ayahId && currentHizbAyahs.length > 0) {
      didAutoResumeRef.current = true;
      setTargetAyahId(lastRead.ayahId);
    }
  }, [loading, lastRead.ayahId, currentHizbAyahs.length]);

  const handleChangeHizb = useCallback(
    (hizb: number) => {
      const clamped = Math.max(1, Math.min(60, hizb));
      setCurrentHizb(clamped);
      saveLastRead(clamped);
    },
    [saveLastRead]
  );

  const audio = useAudioPlayer(currentHizbAyahs, bySurah, currentHizb);

  // Update browser document title dynamically for accessibility
  useEffect(() => {
    const titles: Record<AppTab, string> = {
      reader: `الحزب ${toArabicDigits(currentHizb)} | المصحف المغربي برواية ورش`,
      hizbs: 'فهرس الأحزاب الستين | المصحف المغربي برواية ورش',
      surahs: 'فهرس السور الكريمة | المصحف المغربي برواية ورش',
      challenge: 'تحدي حزب كل يوم | المصحف المغربي برواية ورش'
    };
    document.title = titles[activeTab];
  }, [activeTab, currentHizb]);

  // Keyboard shortcut Ctrl/Cmd + K for instant search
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
    setActiveTab(tab);
    // Keep navigation visible on non-reader pages; auto-hide on entering Mushaf reader for clean reading
    setChromeVisible(tab !== 'reader');
  }, []);

  const handleJumpToHizbOrAyah = useCallback(
    (hizb: number, ayahId?: number) => {
      handleChangeHizb(hizb);
      if (ayahId) {
        setTargetAyahId(ayahId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTab('reader');
      setChromeVisible(false);
    },
    [handleChangeHizb]
  );

  const handleJumpToResume = useCallback(() => {
    if (!lastRead.ayahId) return;
    handleJumpToHizbOrAyah(lastRead.hizb, lastRead.ayahId);
  }, [lastRead.hizb, lastRead.ayahId, handleJumpToHizbOrAyah]);

  const handlePlaySurahFromIndex = useCallback(
    (surahNumber: number, hizb: number, startAyahId: number) => {
      handleJumpToHizbOrAyah(hizb, startAyahId);
      setTimeout(() => {
        audio.playSurah(surahNumber);
      }, 60);
    },
    [handleJumpToHizbOrAyah, audio]
  );

  const activeAyah = audio.activeAyahId ? byId.get(audio.activeAyahId) ?? null : null;
  const isReaderTab = activeTab === 'reader';
  const showFloatingChrome = isReaderTab ? chromeVisible : true;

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
        onJumpToAyah={handleJumpToHizbOrAyah}
        immersiveMode={isReaderTab}
        visible={showFloatingChrome}
      />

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
            loading={loading}
            error={error}
            settings={settings}
            activeAyahId={audio.activeAyahId}
            isPlaying={audio.isPlaying}
            reciter={audio.reciter}
            bookmarkSet={bookmarkSet}
            savedResumeAyahId={lastRead.ayahId}
            savedResumeHizb={lastRead.hizb}
            isHizbCompleted={Boolean(challenge.completedHizbs[currentHizb])}
            isSuggestedToday={stats.suggestedHizb === currentHizb}
            chromeVisible={chromeVisible}
            targetAyahId={targetAyahId}
            onClearTargetAyah={() => setTargetAyahId(null)}
            onToggleChrome={() => setChromeVisible((v) => !v)}
            onHideChrome={() => setChromeVisible(false)}
            onChangeHizb={handleChangeHizb}
            onJumpToResume={handleJumpToResume}
            onOpenHizbGrid={() => handleSelectTab('hizbs')}
            onPlayAyah={audio.playFromAyah}
            onTogglePlay={audio.togglePlay}
            onToggleBookmark={toggleBookmark}
            onSaveResumeAyah={saveResumeAyah}
            onToggleHizbComplete={toggleHizbComplete}
          />
        )}

        {activeTab === 'hizbs' && (
          <HizbGrid
            currentHizb={currentHizb}
            completedHizbs={challenge.completedHizbs}
            suggestedHizb={stats.suggestedHizb}
            onSelectHizb={handleJumpToHizbOrAyah}
            onToggleHizbComplete={toggleHizbComplete}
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
            onOpenHizb={(h) => handleJumpToHizbOrAyah(h)}
            onToggleHizbComplete={toggleHizbComplete}
            onStartNewKhatma={startNewKhatma}
          />
        )}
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
        settings={settings}
        onUpdateSettings={updateSettings}
        onTogglePlay={audio.togglePlay}
        onNext={audio.nextTrack}
        onPrev={audio.prevTrack}
        onSeek={audio.seekTo}
        onCycleSpeed={audio.cyclePlaybackRate}
        onToggleRepeat={() => audio.setRepeatAyah((r) => !r)}
      />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        searchAyahs={searchAyahs}
        onSelectAyah={handleJumpToHizbOrAyah}
      />
    </div>
  );
}

export default App;
