import { useCallback, useEffect, useRef, useState } from 'react';
import type { PrayerMethodId } from '../types/quran';
import {
  computeObligatoryPrayerTimes,
  formatPrayerClock,
  type ObligatoryPrayerId
} from '../utils/prayerCalc';

const SETTINGS_STORAGE_KEY = 'mushaf_prayer_notif_v1';
const FIRED_STORAGE_KEY = 'mushaf_prayer_notif_fired_v1';

export interface PrayerNotificationSettings {
  enabled: boolean;
  prayers: Record<ObligatoryPrayerId, boolean>;
}

export interface ActivePrayerAlert {
  id: ObligatoryPrayerId;
  nameAr: string;
  timeText: string;
  cityName: string;
}

export interface PrayerNotificationsController {
  settings: PrayerNotificationSettings;
  permission: NotificationPermission | 'unsupported';
  activeAlert: ActivePrayerAlert | null;
  dismissAlert: () => void;
  toggleEnabled: () => Promise<void>;
  togglePrayer: (id: ObligatoryPrayerId) => void;
  sendTestNotification: () => Promise<void>;
}

const DEFAULT_SETTINGS: PrayerNotificationSettings = {
  enabled: false,
  prayers: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true
  }
};

function loadSettings(): PrayerNotificationSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<PrayerNotificationSettings>;
    return {
      enabled: Boolean(parsed.enabled),
      prayers: {
        fajr: parsed.prayers?.fajr ?? true,
        dhuhr: parsed.prayers?.dhuhr ?? true,
        asr: parsed.prayers?.asr ?? true,
        maghrib: parsed.prayers?.maghrib ?? true,
        isha: parsed.prayers?.isha ?? true
      }
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(next: PrayerNotificationSettings) {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

function getLocalDayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadFiredMap(): Record<string, number> {
  try {
    const raw = localStorage.getItem(FIRED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, number>;
    const cutoff = Date.now() - 48 * 60 * 60 * 1000;
    const pruned: Record<string, number> = {};
    for (const [k, ts] of Object.entries(parsed)) {
      if (typeof ts === 'number' && ts >= cutoff) {
        pruned[k] = ts;
      }
    }
    return pruned;
  } catch {
    return {};
  }
}

function markPrayerFired(key: string): boolean {
  const map = loadFiredMap();
  if (map[key]) return false;
  map[key] = Date.now();
  try {
    localStorage.setItem(FIRED_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
  return true;
}

function hasPrayerFired(key: string): boolean {
  const map = loadFiredMap();
  return Boolean(map[key]);
}

function getCurrentPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

async function dispatchDiscreetOsNotification(title: string, body: string, tag: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const options: NotificationOptions = {
    body,
    tag,
    icon: '/icons/icon-192.svg',
    badge: '/icons/icon-192.svg',
    dir: 'rtl',
    lang: 'ar',
    silent: false
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, options);
        return;
      }
    }
  } catch {
    // Fall back to direct Notification constructor
  }

  try {
    new Notification(title, options);
  } catch {
    // Ignore restricted environments
  }
}

interface UsePrayerNotificationsParams {
  cityName: string;
  lat: number;
  lng: number;
  method: PrayerMethodId;
}

export function usePrayerNotifications({
  cityName,
  lat,
  lng,
  method
}: UsePrayerNotificationsParams): PrayerNotificationsController {
  const [settings, setSettings] = useState<PrayerNotificationSettings>(() => loadSettings());
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    getCurrentPermission()
  );
  const [activeAlert, setActiveAlert] = useState<ActivePrayerAlert | null>(null);
  const alertTimerRef = useRef<number | null>(null);

  const dismissAlert = useCallback(() => {
    setActiveAlert(null);
    if (alertTimerRef.current !== null) {
      window.clearTimeout(alertTimerRef.current);
      alertTimerRef.current = null;
    }
  }, []);

  const showInAppBanner = useCallback((alert: ActivePrayerAlert) => {
    setActiveAlert(alert);
    if (alertTimerRef.current !== null) {
      window.clearTimeout(alertTimerRef.current);
    }
    alertTimerRef.current = window.setTimeout(() => {
      setActiveAlert(null);
      alertTimerRef.current = null;
    }, 12000);
  }, []);

  const toggleEnabled = useCallback(async () => {
    setSettings((prev) => {
      const next = { ...prev, enabled: !prev.enabled };
      saveSettings(next);
      return next;
    });

    // Request OS Notification permission cleanly on user tap when enabling
    if (!settings.enabled && typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        try {
          const result = await Notification.requestPermission();
          setPermission(result);
        } catch {
          setPermission(getCurrentPermission());
        }
      } else {
        setPermission(Notification.permission);
      }
    }
  }, [settings.enabled]);

  const togglePrayer = useCallback((id: ObligatoryPrayerId) => {
    setSettings((prev) => {
      const next: PrayerNotificationSettings = {
        ...prev,
        prayers: {
          ...prev.prayers,
          [id]: !prev.prayers[id]
        }
      };
      saveSettings(next);
      return next;
    });
  }, []);

  const sendTestNotification = useCallback(async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        try {
          const result = await Notification.requestPermission();
          setPermission(result);
        } catch {
          setPermission(getCurrentPermission());
        }
      } else {
        setPermission(Notification.permission);
      }
    }

    const nowClock = formatPrayerClock(new Date());
    showInAppBanner({
      id: 'dhuhr',
      nameAr: 'تجربة تنبيه الأذان',
      timeText: nowClock,
      cityName
    });

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([100, 70, 100]);
      } catch {
        // Ignore vibrate restrictions
      }
    }

    await dispatchDiscreetOsNotification(
      'تنبيه أذان هادئ ✓',
      `سيصلك إشعار واحد عند دخول وقت كل صلاة في ${cityName} (${nowClock})`,
      'mushaf-adhan-test'
    );
  }, [cityName, showInAppBanner]);

  // Exact-time scheduler + 20s drift/sleep catch-up (strictly ONE notification per prayer per day!)
  useEffect(() => {
    if (!settings.enabled) return;

    let timerId: number | null = null;
    let intervalId: number | null = null;

    const triggerPrayer = (id: ObligatoryPrayerId, nameAr: string, time: Date) => {
      const dayKey = getLocalDayKey(time);
      const fireKey = `${dayKey}:${id}`;
      // Guarantee strictly ONE notification per prayer per day
      if (!markPrayerFired(fireKey)) return;

      const timeText = formatPrayerClock(time);
      showInAppBanner({ id, nameAr, timeText, cityName });

      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate([110, 80, 110]);
        } catch {
          // Ignore vibrate restrictions
        }
      }

      void dispatchDiscreetOsNotification(
        `حان وقت صلاة ${nameAr}`,
        `${cityName} • ${timeText} — حيّ على الصلاة`,
        `adhan-${fireKey}`
      );
    };

    const evaluateAndSchedule = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }

      const now = new Date();
      const nowMs = now.getTime();
      const todayList = computeObligatoryPrayerTimes(lat, lng, method, now);

      // 1. Check if an enabled prayer just arrived (within exact 0..90s window) and hasn't fired yet
      for (const p of todayList) {
        if (!settings.prayers[p.id]) continue;
        const elapsedMs = nowMs - p.time.getTime();
        const fireKey = `${getLocalDayKey(p.time)}:${p.id}`;
        if (elapsedMs >= 0 && elapsedMs <= 90_000 && !hasPrayerFired(fireKey)) {
          triggerPrayer(p.id, p.nameAr, p.time);
        }
      }

      // 2. Find the very next upcoming enabled prayer (today or tomorrow)
      let nextPrayer = todayList.find(
        (p) => settings.prayers[p.id] && p.time.getTime() > nowMs
      );
      if (!nextPrayer) {
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowList = computeObligatoryPrayerTimes(lat, lng, method, tomorrow);
        nextPrayer = tomorrowList.find((p) => settings.prayers[p.id]);
      }

      if (nextPrayer) {
        const delayMs = Math.max(250, Math.min(nextPrayer.time.getTime() - Date.now(), 3_600_000));
        timerId = window.setTimeout(() => {
          evaluateAndSchedule();
        }, delayMs);
      }
    };

    evaluateAndSchedule();
    // Lightweight 20-second check catches wake-from-sleep or timer throttling cleanly
    intervalId = window.setInterval(evaluateAndSchedule, 20_000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        setPermission(getCurrentPermission());
        evaluateAndSchedule();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      if (intervalId !== null) window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [settings, lat, lng, method, cityName, showInAppBanner]);

  useEffect(() => {
    return () => {
      if (alertTimerRef.current !== null) {
        window.clearTimeout(alertTimerRef.current);
      }
    };
  }, []);

  return {
    settings,
    permission,
    activeAlert,
    dismissAlert,
    toggleEnabled,
    togglePrayer,
    sendTestNotification
  };
}
