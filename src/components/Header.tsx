import React, { useState, useRef, useEffect } from 'react';
import type { User } from 'firebase/auth';
import {
  BookOpen,
  LayoutGrid,
  List,
  Flame,
  Search,
  Sun,
  Moon,
  SlidersHorizontal,
  Bookmark,
  CheckCircle2,
  Minus,
  Plus,
  LogIn,
  LogOut,
  Cloud,
  CloudOff,
  WifiOff,
  RefreshCw,
  Clock,
  Sparkles,
  Download
} from 'lucide-react';
import type { AppTab, BookmarkItem, ReaderSettings, SyncStatus } from '../types/quran';
import type { LastReadPosition } from '../hooks/useDailyChallenge';
import { RubStarIcon, toArabicDigits } from './Ornaments';
import { WARSH_SURAHS } from '../data/warshMeta';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  currentHizb: number;
  streak: number;
  isTodayDone: boolean;
  completedCount: number;
  resolvedTheme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  settings: ReaderSettings;
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void;
  bookmarks: BookmarkItem[];
  regularLastRead: LastReadPosition;
  challengeLastRead: LastReadPosition | null;
  onJumpToAyah: (hizb: number, ayahId: number) => void;
  user: User | null;
  syncStatus: SyncStatus;
  onSignIn: () => void;
  onSignOut: () => void;
  canInstallPwa?: boolean;
  onInstallPwa?: () => void;
  immersiveMode?: boolean;
  visible?: boolean;
  onPopoverOpenChange?: (open: boolean) => void;
  onChromeInteraction?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  streak,
  isTodayDone,
  completedCount,
  resolvedTheme,
  onToggleTheme,
  onOpenSearch,
  settings,
  onUpdateSettings,
  bookmarks,
  regularLastRead,
  challengeLastRead,
  onJumpToAyah,
  user,
  syncStatus,
  onSignIn,
  onSignOut,
  canInstallPwa = false,
  onInstallPwa,
  immersiveMode = false,
  visible = true,
  onPopoverOpenChange,
  onChromeInteraction
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    onPopoverOpenChange?.(showSettings || showBookmarks || showAccount);
  }, [showSettings, showBookmarks, showAccount, onPopoverOpenChange]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const syncHeight = () => {
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    };
    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener('resize', syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      setShowSettings(false);
      setShowBookmarks(false);
      setShowAccount(false);
    }
  }, [visible]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setShowSettings(false);
        setShowBookmarks(false);
        setShowAccount(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSettings(false);
        setShowBookmarks(false);
        setShowAccount(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navItems: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'reader', label: 'المصحف', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'hizbs', label: '60 حزباً', icon: <LayoutGrid className="w-4 h-4 shrink-0" /> },
    { id: 'surahs', label: 'السور', icon: <List className="w-4 h-4 shrink-0" /> },
    {
      id: 'challenge',
      label: 'تحدي اليوم',
      icon: <Flame className="w-4 h-4 shrink-0" />,
      badge: isTodayDone ? '✓' : `${toArabicDigits(completedCount)}/60`
    },
    { id: 'prayer', label: 'الصلاة', icon: <Clock className="w-4 h-4 shrink-0" /> },
    { id: 'adhkar', label: 'الأذكار', icon: <Sparkles className="w-4 h-4 shrink-0" /> }
  ];

  const headerPositionClass = immersiveMode
    ? `fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`
    : 'sticky top-0 z-40';

  return (
    <header
      ref={headerRef}
      aria-hidden={immersiveMode && !visible ? true : undefined}
      onPointerDownCapture={() => onChromeInteraction?.()}
      className={`${headerPositionClass} border-b border-[var(--border-ornate)] bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-sm`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 start-2 z-50 rounded-lg bg-[var(--emerald-deep)] px-4 py-2 text-sm font-bold text-white"
      >
        تخطي إلى المحتوى الرئيسي
      </a>

      <div className="max-w-7xl mx-auto px-2 sm:px-5 py-2 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => onSelectTab('reader')}
          className="flex items-center gap-1.5 sm:gap-2.5 text-start group rounded-xl py-1 px-1 sm:px-1.5 hover:bg-[var(--bg-subtle)]/60 transition-colors cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0E4E3B] to-[#07291F] border border-[#D4A843]/70 flex items-center justify-center text-[#F0CC78] shadow-sm shrink-0 group-hover:scale-105 transition-transform">
            <RubStarIcon className="w-4 h-4 sm:w-6 sm:h-6" />
          </div>
          <div className="leading-tight">
            <span className="block sm:hidden font-amiri text-base font-bold text-[var(--emerald-deep)] whitespace-nowrap">
              مصحف ورش
            </span>
            <span className="hidden sm:block font-amiri text-xl font-bold text-[var(--emerald-deep)] whitespace-nowrap">
              المصحف المغربي
            </span>
            <span className="block sm:hidden text-[0.65rem] font-semibold text-[var(--gold-primary)] whitespace-nowrap">
              60 حزباً
            </span>
            <span className="hidden sm:block text-[0.72rem] font-semibold text-[var(--gold-primary)] whitespace-nowrap">
              رواية ورش عن نافع • 60 حزباً
            </span>
          </div>
        </button>

        {/* Desktop Primary Navigation */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-1 bg-[var(--bg-subtle)]/75 p-1 rounded-xl border border-[var(--border-subtle)] shrink-0">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]/80'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[0.68rem] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap ${
                      active
                        ? 'bg-[#D4A843] text-[#07291F]'
                        : isTodayDone
                          ? 'bg-emerald-600/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-[var(--gold-soft)] text-[var(--gold-primary)]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 relative shrink-0" ref={popoverRef}>
          {/* Streak Quick Pill */}
          <button
            type="button"
            onClick={() => onSelectTab('challenge')}
            className={`hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              isTodayDone
                ? 'bg-[var(--emerald-soft)] border-[var(--emerald-rich)]/40 text-[var(--emerald-deep)]'
                : 'bg-[var(--gold-soft)] border-[var(--border-ornate)] text-[var(--gold-primary)]'
            }`}
            aria-label={`تحدي حزب كل يوم: سلسلة ${streak} أيام`}
          >
            {isTodayDone ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--emerald-rich)]" />
            ) : (
              <Flame className="w-3.5 h-3.5" />
            )}
            <span>{toArabicDigits(streak)} يوم</span>
          </button>

          {/* Search Button */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] hover:border-[var(--gold-primary)] transition-colors cursor-pointer"
            aria-label="البحث في القرآن الكريم"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Bookmarks Popover Button */}
          {(() => {
            const totalMarks =
              (challengeLastRead?.ayahId ? 1 : 0) +
              (regularLastRead.ayahId ? 1 : 0) +
              bookmarks.length;
            return (
              <button
                type="button"
                onClick={() => {
                  setShowBookmarks((v) => !v);
                  setShowSettings(false);
                  setShowAccount(false);
                }}
                aria-expanded={showBookmarks}
                aria-label="المرجعيات ومواضع القراءة"
                className={`relative p-1.5 sm:p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  showBookmarks
                    ? 'bg-[var(--emerald-deep)] text-white border-[var(--emerald-deep)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] hover:border-[var(--gold-primary)]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                {totalMarks > 0 && (
                  <span className="absolute -top-1 -start-1 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-[var(--gold-primary)] text-[#07291F] text-[0.62rem] font-extrabold flex items-center justify-center">
                    {toArabicDigits(totalMarks)}
                  </span>
                )}
              </button>
            );
          })()}

          {/* Typography & Display Settings Popover */}
          <button
            type="button"
            onClick={() => {
              setShowSettings((v) => !v);
              setShowBookmarks(false);
              setShowAccount(false);
            }}
            aria-expanded={showSettings}
            aria-label="إعدادات القراءة والخط"
            className={`p-1.5 sm:p-2.5 rounded-xl border transition-colors cursor-pointer ${
              showSettings
                ? 'bg-[var(--emerald-deep)] text-white border-[var(--emerald-deep)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] hover:border-[var(--gold-primary)]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {/* Discreet Native PWA Install Button (only visible when browser offers install) */}
          {canInstallPwa && onInstallPwa && (
            <button
              type="button"
              onClick={onInstallPwa}
              className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--emerald-deep)] hover:border-[var(--gold-primary)] transition-colors cursor-pointer inline-flex items-center gap-1"
              aria-label="تثبيت التطبيق على جهازك"
              title="تثبيت التطبيق على جهازك"
            >
              <Download className="w-4 h-4" />
              <span className="hidden xl:inline text-xs font-bold">تثبيت</span>
            </button>
          )}

          {/* Discreet WhatsApp Share Button (same palette) */}
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              'المصحف المغربي برواية ورش\nhttps://quran-60hizb.cloud.run/mushaf'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--emerald-deep)] hover:border-[var(--gold-primary)] transition-colors cursor-pointer inline-flex items-center justify-center"
            aria-label="مشاركة التطبيق عبر واتساب"
            title="مشاركة التطبيق عبر واتساب"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
              <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
            </svg>
          </a>

          {/* Light/Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--gold-primary)] hover:border-[var(--gold-primary)] transition-colors cursor-pointer"
            aria-label={resolvedTheme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
          >
            {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Google Account Sync Button / Avatar */}
          {user ? (
            <button
              type="button"
              onClick={() => {
                setShowAccount((v) => !v);
                setShowSettings(false);
                setShowBookmarks(false);
              }}
              aria-expanded={showAccount}
              aria-label="حسابك والمزامنة بين الأجهزة"
              className="relative flex items-center gap-1 sm:gap-1.5 ps-1 sm:ps-1.5 pe-1.5 sm:pe-2 py-0.5 sm:py-1 rounded-xl border border-[var(--emerald-rich)]/50 bg-[var(--emerald-soft)] text-[var(--emerald-deep)] hover:border-[var(--gold-primary)] transition-colors cursor-pointer"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg object-cover border border-[var(--gold-primary)]/50"
                />
              ) : (
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[var(--emerald-deep)] text-[#F4D992] text-xs font-extrabold flex items-center justify-center">
                  {(user.displayName || user.email || 'م')[0].toUpperCase()}
                </span>
              )}
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  syncStatus === 'syncing'
                    ? 'bg-sky-400 animate-pulse'
                    : syncStatus === 'pending'
                      ? 'bg-amber-400'
                      : syncStatus === 'offline'
                        ? 'bg-slate-400'
                        : syncStatus === 'error'
                          ? 'bg-red-500'
                          : 'bg-emerald-500'
                }`}
                title={
                  syncStatus === 'syncing'
                    ? 'جارٍ مزامنة التغييرات...'
                    : syncStatus === 'pending'
                      ? 'محفوظ محلياً بدون إنترنت — ستتم المزامنة تلقائياً فور عودة الاتصال'
                      : syncStatus === 'offline'
                        ? 'وضع عدم الاتصال (البيانات محفوظة على جهازك)'
                        : syncStatus === 'error'
                          ? 'تعذرت المزامنة مؤقتاً'
                          : 'متزامن ✓'
                }
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[var(--emerald-deep)] hover:bg-[var(--emerald-rich)] text-[#FFF9EC] text-xs font-bold shadow-sm transition-colors cursor-pointer"
              aria-label={
                syncStatus === 'offline'
                  ? 'وضع عدم الاتصال — تسجيل الدخول بـ Google متاح عند عودة الإنترنت'
                  : 'تسجيل الدخول بحساب Google للمزامنة'
              }
            >
              {syncStatus === 'offline' ? (
                <WifiOff className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <LogIn className="w-3.5 h-3.5 text-[#F4D992]" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === 'offline' ? 'بدون إنترنت' : 'دخول Google'}
              </span>
            </button>
          )}

          {/* Account Sync Popover */}
          {showAccount && user && (
            <div className="absolute top-full end-0 mt-2 w-72 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-ornate)] shadow-2xl p-4 z-50 space-y-3">
              <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-xl object-cover border border-[var(--gold-primary)]/50"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[var(--emerald-deep)] text-[#F4D992] font-bold flex items-center justify-center">
                    {(user.displayName || user.email || 'م')[0].toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--ink-primary)] truncate">
                    {user.displayName || 'مستخدم'}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] truncate" dir="ltr">
                    {user.email}
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-2 text-xs font-bold rounded-xl px-3 py-2 ${
                  syncStatus === 'pending' || syncStatus === 'offline'
                    ? 'bg-[var(--gold-soft)] text-[var(--gold-primary)]'
                    : syncStatus === 'error'
                      ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                      : 'bg-[var(--emerald-soft)]/70 text-[var(--emerald-deep)]'
                }`}
              >
                {syncStatus === 'pending' ? (
                  <CloudOff className="w-4 h-4 shrink-0" />
                ) : syncStatus === 'offline' ? (
                  <WifiOff className="w-4 h-4 shrink-0" />
                ) : syncStatus === 'syncing' ? (
                  <RefreshCw className="w-4 h-4 shrink-0 animate-spin" />
                ) : syncStatus === 'error' ? (
                  <CloudOff className="w-4 h-4 shrink-0" />
                ) : (
                  <Cloud className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {syncStatus === 'syncing'
                    ? 'جارٍ مزامنة التغييرات...'
                    : syncStatus === 'pending'
                      ? 'محفوظ محلياً بدون إنترنت — ستتم المزامنة تلقائياً فور عودة الاتصال'
                      : syncStatus === 'offline'
                        ? 'وضع عدم الاتصال (البيانات محفوظة على جهازك)'
                        : syncStatus === 'error'
                          ? 'تعذرت المزامنة مؤقتاً'
                          : 'المزامنة مفعّلة بين الهاتف والحاسوب ✓'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAccount(false);
                  onSignOut();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[var(--bg-subtle)] hover:bg-red-500/15 hover:text-red-700 dark:hover:text-red-300 text-xs font-bold text-[var(--ink-secondary)] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          )}

          {/* Settings Popover Panel */}
          {showSettings && (
            <div className="absolute top-full end-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-ornate)] shadow-2xl p-4 z-50 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                <span className="font-bold text-sm text-[var(--emerald-deep)]">إعدادات المصحف</span>
                <span className="text-xs text-[var(--ink-muted)]">خط ورش العثماني</span>
              </div>

              {/* Font Size Control */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-secondary)]">
                  <span>حجم الخط القرآني</span>
                  <span>{Math.round((settings.fontSizeRem / 1.95) * 100)}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        fontSizeRem: Math.max(1.4, Number((settings.fontSizeRem - 0.15).toFixed(2)))
                      })
                    }
                    className="p-2 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--gold-soft)] text-[var(--ink-primary)] cursor-pointer"
                    aria-label="تصغير الخط"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={1.4}
                    max={2.75}
                    step={0.05}
                    value={settings.fontSizeRem}
                    onChange={(e) => onUpdateSettings({ fontSizeRem: Number(e.target.value) })}
                    className="flex-1"
                    aria-label="تعديل حجم الخط"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        fontSizeRem: Math.min(2.75, Number((settings.fontSizeRem + 0.15).toFixed(2)))
                      })
                    }
                    className="p-2 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--gold-soft)] text-[var(--ink-primary)] cursor-pointer"
                    aria-label="تكبير الخط"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Reading Layout Mode */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[var(--ink-secondary)]">نمط العرض</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ readingMode: 'mushaf' })}
                    aria-pressed={settings.readingMode === 'mushaf'}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      settings.readingMode === 'mushaf'
                        ? 'bg-[var(--emerald-deep)] text-white border-[var(--emerald-deep)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    صفحة مصحف متصلة
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ readingMode: 'verses' })}
                    aria-pressed={settings.readingMode === 'verses'}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      settings.readingMode === 'verses'
                        ? 'bg-[var(--emerald-deep)] text-white border-[var(--emerald-deep)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    آية بآية مفصلة
                  </button>
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-2.5 pt-1 border-t border-[var(--border-subtle)]">
                <label className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer">
                  <span>إظهار علامات الأثمان والأرباع (۞)</span>
                  <input
                    type="checkbox"
                    checked={settings.showThumnMarkers}
                    onChange={(e) => onUpdateSettings({ showThumnMarkers: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer">
                  <span>تمرير تلقائي مع التلاوة المتزامنة</span>
                  <input
                    type="checkbox"
                    checked={settings.autoScrollAudio}
                    onChange={(e) => onUpdateSettings({ autoScrollAudio: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Bookmarks Popover Panel: 2 Fixed Ribbons + Optional Manual Favorites */}
          {showBookmarks && (
            <div className="absolute top-full end-0 mt-2 w-80 sm:w-[22rem] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-ornate)] shadow-2xl p-4 z-50 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5 mb-3">
                <span className="font-bold text-sm text-[var(--emerald-deep)]">المرجعيات ومواضع القراءة</span>
                <span className="text-[0.68rem] text-[var(--ink-muted)]">فصل التحدي عن القراءة العادية</span>
              </div>

              {/* Fixed Single-Ribbon Cards */}
              <div className="space-y-2 mb-3.5">
                {/* Ribbon 1: 60-Hizb Challenge */}
                <div className="rounded-xl border border-[#D4A843]/60 bg-[var(--gold-soft)]/50 p-2.5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--gold-primary)]">
                      <Flame className="w-3.5 h-3.5" />
                      <span>آخر موضع في تحدي 60 حزباً</span>
                    </span>
                    {challengeLastRead?.ayahId && (
                      <span className="px-2 py-0.5 rounded-full bg-[#D4A843] text-[#07291F] text-[0.65rem] font-extrabold">
                        الحزب {toArabicDigits(challengeLastRead.hizb)}
                      </span>
                    )}
                  </div>
                  {challengeLastRead?.ayahId ? (
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToAyah(challengeLastRead.hizb, challengeLastRead.ayahId!);
                        setShowBookmarks(false);
                      }}
                      className="w-full text-start rounded-lg bg-[var(--bg-elevated)]/90 hover:bg-[var(--bg-elevated)] border border-[var(--border-ornate)]/70 p-2 transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[var(--emerald-deep)] mb-0.5">
                        {challengeLastRead.surah
                          ? `سورة ${WARSH_SURAHS[challengeLastRead.surah - 1]?.nameAr ?? ''} — آية ${toArabicDigits(challengeLastRead.ayahNo ?? 1)}`
                          : `الحزب ${toArabicDigits(challengeLastRead.hizb)}`}
                      </div>
                      {challengeLastRead.preview && (
                        <p className="font-warsh text-sm text-[var(--ink-secondary)] truncate">
                          {challengeLastRead.preview}...
                        </p>
                      )}
                    </button>
                  ) : (
                    <p className="text-[0.72rem] text-[var(--ink-muted)] leading-relaxed">
                      لم يُحدَّد بعد. المس أي آية في المصحف واختر «حفظ لتحدي 60 حزباً».
                    </p>
                  )}
                </div>

                {/* Ribbon 2: Regular Reading */}
                <div className="rounded-xl border border-[var(--emerald-rich)]/35 bg-[var(--emerald-soft)]/45 p-2.5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--emerald-deep)]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>آخر موضع في القراءة العادية</span>
                    </span>
                    {regularLastRead.ayahId && (
                      <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-deep)] text-[#F4D992] text-[0.65rem] font-extrabold">
                        الحزب {toArabicDigits(regularLastRead.hizb)}
                      </span>
                    )}
                  </div>
                  {regularLastRead.ayahId ? (
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToAyah(regularLastRead.hizb, regularLastRead.ayahId!);
                        setShowBookmarks(false);
                      }}
                      className="w-full text-start rounded-lg bg-[var(--bg-elevated)]/90 hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2 transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[var(--emerald-deep)] mb-0.5">
                        {regularLastRead.surah
                          ? `سورة ${WARSH_SURAHS[regularLastRead.surah - 1]?.nameAr ?? ''} — آية ${toArabicDigits(regularLastRead.ayahNo ?? 1)}`
                          : `الحزب ${toArabicDigits(regularLastRead.hizb)}`}
                      </div>
                      {regularLastRead.preview && (
                        <p className="font-warsh text-sm text-[var(--ink-secondary)] truncate">
                          {regularLastRead.preview}...
                        </p>
                      )}
                    </button>
                  ) : (
                    <p className="text-[0.72rem] text-[var(--ink-muted)] leading-relaxed">
                      لم يُحدَّد بعد. المس أي آية في المصحف واختر «حفظ للقراءة العادية».
                    </p>
                  )}
                </div>
              </div>

              {/* Manual Favorite Verses (Strictly separate from progress ribbons) */}
              <div className="border-t border-[var(--border-subtle)] pt-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-xs text-[var(--ink-secondary)]">آيات مميزة (المفضلة)</span>
                  <span className="text-[0.68rem] text-[var(--ink-muted)]">
                    {toArabicDigits(bookmarks.length)} آية
                  </span>
                </div>
                {bookmarks.length === 0 ? (
                  <p className="text-[0.72rem] text-[var(--ink-muted)] text-center py-2.5">
                    لا توجد آيات مميزة بعد. تُضاف هنا فقط عند اختيار «آية مميزة» يدوياً.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-48 overflow-y-auto">
                    {bookmarks.map((bm) => {
                      const surah = WARSH_SURAHS[bm.surah - 1];
                      return (
                        <li key={bm.ayahId}>
                          <button
                            type="button"
                            onClick={() => {
                              onJumpToAyah(bm.hizb, bm.ayahId);
                              setShowBookmarks(false);
                            }}
                            className="w-full text-start p-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--gold-soft)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between text-xs font-bold text-[var(--emerald-deep)] mb-0.5">
                              <span>
                                سورة {surah?.nameAr} — آية {toArabicDigits(bm.ayahNo)}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold-primary)] text-[0.65rem]">
                                الحزب {toArabicDigits(bm.hizb)}
                              </span>
                            </div>
                            <p className="font-warsh text-sm text-[var(--ink-secondary)] truncate">{bm.preview}...</p>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Bottom-of-Header Navigation Strip (6 crisp compact tabs) */}
      <nav
        aria-label="التنقل للهاتف"
        className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-1.5"
      >
        <div className="grid grid-cols-6 gap-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl text-[0.65rem] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--emerald-deep)] text-[#FFF9EC]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {item.icon}
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
