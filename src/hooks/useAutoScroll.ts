import { useCallback, useEffect, useRef, useState } from 'react';

export type AutoScrollSpeed = 1 | 2;

const SPEED_STORAGE_KEY = 'mushaf_autoscroll_speed_v1';

// Base pixels per second at default 1.85rem font size
const BASE_PX_PER_SEC: Record<AutoScrollSpeed, number> = {
  1: 20, // هادئ — calm reflective pace
  2: 36  // متوسط — steady Hizb reading pace
};

function loadInitialSpeed(): AutoScrollSpeed {
  try {
    const saved = Number(localStorage.getItem(SPEED_STORAGE_KEY));
    if (saved === 1 || saved === 2) return saved;
  } catch {
    // Ignore storage errors
  }
  return 1;
}

interface UseAutoScrollOptions {
  fontSizeRem: number;
  shouldPause: boolean;
  resetKey: number;
}

export function useAutoScroll({ fontSizeRem, shouldPause, resetKey }: UseAutoScrollOptions) {
  const [isActive, setIsActive] = useState(false);
  const [speed, setSpeedState] = useState<AutoScrollSpeed>(() => loadInitialSpeed());
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const speedRef = useRef<AutoScrollSpeed>(speed);
  const fontScaleRef = useRef<number>(1);

  speedRef.current = speed;
  // Scale speed gently with user's chosen font size so reading pace stays natural
  fontScaleRef.current = Math.max(0.85, Math.min(1.45, fontSizeRem / 1.85));

  const setSpeed = useCallback((next: AutoScrollSpeed) => {
    setSpeedState(next);
    try {
      localStorage.setItem(SPEED_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeed(speedRef.current === 1 ? 2 : 1);
  }, [setSpeed]);

  const stop = useCallback(() => {
    setIsActive(false);
  }, []);

  const start = useCallback(() => {
    setIsActive(true);
  }, []);

  const toggle = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  // Automatically stop when switching Hizb
  useEffect(() => {
    setIsActive(false);
  }, [resetKey]);

  // Automatically pause if audio starts, a verse card opens, or a modal opens
  useEffect(() => {
    if (shouldPause && isActive) {
      setIsActive(false);
    }
  }, [shouldPause, isActive]);

  // Screen Wake Lock management while auto-scrolling
  useEffect(() => {
    if (!isActive) {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
      return;
    }

    let cancelled = false;
    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator && navigator.wakeLock) {
          const sentinel = await navigator.wakeLock.request('screen');
          if (cancelled) {
            sentinel.release().catch(() => {});
          } else {
            wakeLockRef.current = sentinel;
          }
        }
      } catch {
        // Ignore unsupported or battery-saver wakeLock rejections
      }
    };
    requestWakeLock();

    return () => {
      cancelled = true;
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [isActive]);

  // Smooth sub-pixel RAF scroll loop + automatic pause on manual scroll or end-of-page
  useEffect(() => {
    if (!isActive) return;

    let rafId = 0;
    let lastTs = performance.now();
    let carry = 0;
    let touchStartY: number | null = null;

    const handleWheel = () => {
      setIsActive(false);
    };
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY !== null && e.touches.length === 1) {
        if (Math.abs(e.touches[0].clientY - touchStartY) > 16) {
          setIsActive(false);
        }
      }
    };
    const handleTouchEnd = () => {
      touchStartY = null;
    };
    const handleVisibility = () => {
      if (document.hidden) setIsActive(false);
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (window.scrollY >= maxScrollY - 3) {
        setIsActive(false);
        return;
      }

      const pxPerSec = BASE_PX_PER_SEC[speedRef.current] * fontScaleRef.current;
      carry += pxPerSec * dt;
      const step = Math.trunc(carry);
      if (step >= 1) {
        carry -= step;
        window.scrollBy({ top: step, left: 0, behavior: 'auto' });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isActive]);

  return {
    isActive,
    speed,
    setSpeed,
    cycleSpeed,
    start,
    stop,
    toggle
  };
}
