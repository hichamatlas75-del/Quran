import React, { useState, useMemo, useCallback, useEffect } from 'react';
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
    saveLastRead,
    updateSettings
  } = useDailyChallenge();

  const [activeTab, setActiveTab] = useState<AppTab>('reader');
  const [focusMode, setFocusMode] = useState(false);
  const [currentHizb, setCurrentHizb] = useState<number>(() =>
    lastRead.hizb >= 1 && lastRead.hizb <= 60 ? lastRead.hizb : 1
  );
  const [targetAyahId, setTargetAyahId] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const currentHizbAyahs = useMemo(() => byHizb.get(currentHizb) ?? [], [byHizb, currentHizb]);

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

  const handleJumpToHizbOrAyah = useCallback(
    (hizb: number, ayahId?: number) => {
      handleChangeHizb(hizb);
      if (ayahId) {
        setTargetAyahId(ayahId);
        saveLastRead(hizb, ayahId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setActiveTab('reader');
    },
    [handleChangeHizb, saveLastRead]
  );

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

  return (
    <div className="min-h-screen flex flex-col pb-16 sm:pb-12">
      {!focusMode && (
        <Header
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab !== 'reader') setFocusMode(false);
          }}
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
        />
      )}

      <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-2 sm:px-5 py-3 sm:py-7">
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
            isHizbCompleted={Boolean(challenge.completedHizbs[currentHizb])}
            isSuggestedToday={stats.suggestedHizb === currentHizb}
            focusMode={focusMode}
            targetAyahId={targetAyahId}
            onClearTargetAyah={() => setTargetAyahId(null)}
            onChangeHizb={handleChangeHizb}
            onOpenHizbGrid={() => setActiveTab('hizbs')}
            onPlayAyah={audio.playFromAyah}
            onTogglePlay={audio.togglePlay}
            onToggleBookmark={toggleBookmark}
            onToggleHizbComplete={toggleHizbComplete}
            onToggleFocusMode={() => setFocusMode((f) => !f)}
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
