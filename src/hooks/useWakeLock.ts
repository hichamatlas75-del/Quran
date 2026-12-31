import { useEffect, useRef } from 'react';

/**
 * Keeps the device screen awake while the application is open and visible
 * using the Screen Wake Lock API, automatically re-acquiring after tab switches
 * or on first user gesture if the browser defers initial lock acquisition.
 */
export function useWakeLock(enabled = true) {
  const sentinelRef = useRef<WakeLockSentinel | null>(null);
  const requestingRef = useRef(false);

  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('wakeLock' in navigator)) {
      return;
    }

    let cancelled = false;

    const acquire = async () => {
      if (cancelled || requestingRef.current) return;
      if (document.visibilityState !== 'visible') return;
      if (sentinelRef.current && !sentinelRef.current.released) return;

      requestingRef.current = true;
      try {
        const sentinel = await navigator.wakeLock.request('screen');
        if (cancelled) {
          sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        sentinel.addEventListener(
          'release',
          () => {
            if (sentinelRef.current === sentinel) {
              sentinelRef.current = null;
            }
          },
          { once: true }
        );
      } catch {
        // Silently ignore unsupported devices, low-battery blocks, or pre-gesture rejections
      } finally {
        requestingRef.current = false;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        acquire();
      }
    };

    const handleUserGesture = () => {
      if (!sentinelRef.current || sentinelRef.current.released) {
        acquire();
      }
    };

    acquire();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handleUserGesture, { passive: true });
    window.addEventListener('keydown', handleUserGesture, { passive: true });

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handleUserGesture);
      window.removeEventListener('keydown', handleUserGesture);
      if (sentinelRef.current) {
        sentinelRef.current.release().catch(() => {});
        sentinelRef.current = null;
      }
    };
  }, [enabled]);
}
