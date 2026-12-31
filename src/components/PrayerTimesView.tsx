import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Coordinates, PrayerTimes, Qibla } from 'adhan';
import {
  MapPin,
  Navigation,
  Compass,
  Clock,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  AlertCircle,
  Loader2,
  SlidersHorizontal,
  Bell,
  BellOff,
  Check
} from 'lucide-react';
import type { PrayerMethodId } from '../types/quran';
import type { PrayerNotificationsController } from '../hooks/usePrayerNotifications';
import {
  MOROCCAN_AND_WORLD_CITIES,
  PRAYER_METHODS,
  findNearestCity
} from '../data/prayerCities';
import {
  buildCalculationParams,
  formatPrayerClock,
  OBLIGATORY_PRAYERS
} from '../utils/prayerCalc';
import { RubStarIcon } from './Ornaments';

interface PrayerTimesViewProps {
  cityName: string;
  lat: number;
  lng: number;
  method: PrayerMethodId;
  notifications: PrayerNotificationsController;
  onUpdateLocation: (cityName: string, lat: number, lng: number, method?: PrayerMethodId) => void;
  onUpdateMethod: (method: PrayerMethodId) => void;
}

interface DeviceOrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

const formatClock = formatPrayerClock;

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function bearingDirectionAr(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  if (normalized >= 337.5 || normalized < 22.5) return 'شمالاً';
  if (normalized < 67.5) return 'شمال شرق';
  if (normalized < 112.5) return 'شرقاً';
  if (normalized < 157.5) return 'جنوب شرق';
  if (normalized < 202.5) return 'جنوباً';
  if (normalized < 247.5) return 'جنوب غرب';
  if (normalized < 292.5) return 'غرباً';
  return 'شمال غرب';
}

function getDateKeyForZone(date: Date, timeZone?: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...(timeZone ? { timeZone } : {})
    }).formatToParts(date);
    const y = parts.find((p) => p.type === 'year')?.value ?? String(date.getFullYear());
    const m = parts.find((p) => p.type === 'month')?.value ?? String(date.getMonth() + 1).padStart(2, '0');
    const d = parts.find((p) => p.type === 'day')?.value ?? String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  } catch {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}

export const PrayerTimesView: React.FC<PrayerTimesViewProps> = ({
  cityName,
  lat,
  lng,
  method,
  notifications,
  onUpdateLocation,
  onUpdateMethod
}) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [showCitySelector, setShowCitySelector] = useState(false);

  // Interactive real-time Qibla compass sensor state
  // Auto-enable immediately on Android/browsers that do not require an iOS permission gesture
  const needsIosPermission = useMemo(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) return false;
    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    return typeof DOE.requestPermission === 'function';
  }, []);

  const [compassActive, setCompassActive] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) return false;
    const DOE = DeviceOrientationEvent as unknown as { requestPermission?: unknown };
    return typeof DOE.requestPermission !== 'function';
  });
  const [userInitiatedCompass, setUserInitiatedCompass] = useState(false);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [smoothDialDeg, setSmoothDialDeg] = useState<number>(0);
  const [smoothNeedleDeg, setSmoothNeedleDeg] = useState<number | null>(null);
  const [compassIsAbsolute, setCompassIsAbsolute] = useState<boolean>(true);
  const [compassNotice, setCompassNotice] = useState<string | null>(null);
  const wasAlignedRef = useRef(false);
  const smoothHeadingRef = useRef<number | null>(null);
  const continuousDialRef = useRef<number>(0);
  const continuousNeedleRef = useRef<number | null>(null);

  // Live 1-second timer for next-prayer countdown ONLY (lightweight!)
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Match selected preset city to get its exact IANA timeZone (e.g. Asia/Riyadh, Europe/Paris, America/Toronto)
  const matchedCity = useMemo(
    () =>
      MOROCCAN_AND_WORLD_CITIES.find(
        (c) => Math.abs(c.lat - lat) < 0.08 && Math.abs(c.lng - lng) < 0.08
      ) ?? null,
    [lat, lng]
  );
  const activeTimeZone = matchedCity?.timeZone;
  const dayKey = getDateKeyForZone(new Date(nowMs), activeTimeZone);

  // Recompute astronomical prayer times & Qibla ONLY when date, coordinates, or method change (once per day!)
  const dailySchedule = useMemo(() => {
    const [y, m, d] = dayKey.split('-').map(Number);
    const todayNoon = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const tomorrowNoon = new Date(Date.UTC(y, m - 1, d + 1, 12, 0, 0));

    const coords = new Coordinates(lat, lng);
    const params = buildCalculationParams(method);
    const todayTimes = new PrayerTimes(coords, todayNoon, params);
    const tomorrowTimes = new PrayerTimes(coords, tomorrowNoon, params);

    const entries = [
      { id: 'fajr', nameAr: 'الفجر', time: todayTimes.fajr, icon: <Moon className="w-5 h-5" /> },
      { id: 'sunrise', nameAr: 'الشروق', time: todayTimes.sunrise, icon: <Sunrise className="w-5 h-5" />, isOptional: true },
      { id: 'dhuhr', nameAr: 'الظهر', time: todayTimes.dhuhr, icon: <Sun className="w-5 h-5" /> },
      { id: 'asr', nameAr: 'العصر', time: todayTimes.asr, icon: <Sun className="w-5 h-5 opacity-80" /> },
      { id: 'maghrib', nameAr: 'المغرب', time: todayTimes.maghrib, icon: <Sunset className="w-5 h-5" /> },
      { id: 'isha', nameAr: 'العشاء', time: todayTimes.isha, icon: <Moon className="w-5 h-5" /> }
    ];

    const qiblaBearing = Math.round(Qibla(coords));

    let hijriDateAr = '';
    try {
      hijriDateAr = new Intl.DateTimeFormat('ar-MA-u-ca-islamic-umalqura-nu-latn', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        ...(activeTimeZone ? { timeZone: activeTimeZone } : {})
      }).format(todayNoon);
    } catch {
      hijriDateAr = '';
    }

    const gregorianDateAr = new Intl.DateTimeFormat('ar-MA-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      ...(activeTimeZone ? { timeZone: activeTimeZone } : {})
    }).format(todayNoon);

    return {
      entries,
      tomorrowFajr: tomorrowTimes.fajr,
      qiblaBearing,
      hijriDateAr,
      gregorianDateAr
    };
  }, [dayKey, lat, lng, method, activeTimeZone]);

  // Fast O(1) next-prayer & remaining-ms derivation per second
  const obligatory = dailySchedule.entries.filter((e) => !e.isOptional);
  const nextEntry =
    obligatory.find((e) => e.time.getTime() > nowMs) ?? {
      id: 'fajr',
      nameAr: 'الفجر (غداً)',
      time: dailySchedule.tomorrowFajr,
      icon: <Moon className="w-5 h-5" />
    };
  const remainingMs = Math.max(0, nextEntry.time.getTime() - nowMs);

  // Real-time magnetic compass listener (prioritizes true North absolute events, never overwritten by relative gyro!)
  useEffect(() => {
    if (!compassActive) {
      setDeviceHeading(null);
      setSmoothNeedleDeg(null);
      setSmoothDialDeg(0);
      smoothHeadingRef.current = null;
      continuousDialRef.current = 0;
      continuousNeedleRef.current = null;
      wasAlignedRef.current = false;
      return;
    }

    const startedAt = Date.now();
    let gotReading = false;
    let hasAbsoluteSource = false;
    let lastEmitTs = 0;

    const getScreenAngle = () => {
      const a =
        window.screen?.orientation?.angle ??
        (window as unknown as { orientation?: number }).orientation ??
        0;
      return Number.isFinite(a) ? a : 0;
    };

    const shortestDelta = (from: number, to: number) => {
      let diff = ((to - from + 540) % 360) - 180;
      if (diff < -180) diff += 360;
      return diff;
    };

    const applyHeading = (rawHeading: number, isAbs: boolean) => {
      const normalized = ((rawHeading % 360) + 360) % 360;
      gotReading = true;
      setCompassNotice(null);
      setCompassIsAbsolute(isAbs);

      // Exponential low-pass smoothing on circular heading for steady, jitter-free needle motion
      if (smoothHeadingRef.current === null) {
        smoothHeadingRef.current = normalized;
      } else {
        const delta = shortestDelta(smoothHeadingRef.current, normalized);
        smoothHeadingRef.current = ((smoothHeadingRef.current + delta * 0.32) % 360 + 360) % 360;
      }

      // Throttle React updates to ~30 FPS for silky smooth CSS transforms without wasted renders
      const nowTs = performance.now();
      if (nowTs - lastEmitTs < 32) return;
      lastEmitTs = nowTs;

      const h = smoothHeadingRef.current;
      setDeviceHeading(Math.round(h));

      // Continuous unwrapped angles so crossing 359° <-> 0° NEVER spins backwards!
      const targetDial = ((-h) % 360 + 360) % 360;
      continuousDialRef.current += shortestDelta(continuousDialRef.current, targetDial);
      setSmoothDialDeg(continuousDialRef.current);

      const targetNeedle = ((dailySchedule.qiblaBearing - h) % 360 + 360) % 360;
      if (continuousNeedleRef.current === null) {
        continuousNeedleRef.current = targetNeedle;
      } else {
        continuousNeedleRef.current += shortestDelta(continuousNeedleRef.current, targetNeedle);
      }
      setSmoothNeedleDeg(continuousNeedleRef.current);
    };

    // 1. Primary Android Magnetic North listener (deviceorientationabsolute)
    const onAbsolute = (ev: DeviceOrientationEvent) => {
      if (typeof ev.alpha === 'number' && Number.isFinite(ev.alpha)) {
        hasAbsoluteSource = true;
        const heading = (360 - ev.alpha + getScreenAngle()) % 360;
        applyHeading(heading, true);
      }
    };

    // 2. iOS Safari (webkitCompassHeading) + fallback if deviceorientationabsolute isn't emitted
    const onStandard = (ev: DeviceOrientationEvent) => {
      const webkitEv = ev as DeviceOrientationEventWithWebkit;
      if (typeof webkitEv.webkitCompassHeading === 'number' && Number.isFinite(webkitEv.webkitCompassHeading)) {
        hasAbsoluteSource = true;
        applyHeading(webkitEv.webkitCompassHeading, true);
        return;
      }
      if (hasAbsoluteSource) return; // CRITICAL: never let relative gyro overwrite true magnetic North!
      if (typeof ev.alpha === 'number' && Number.isFinite(ev.alpha)) {
        if (ev.absolute === true) {
          hasAbsoluteSource = true;
          applyHeading((360 - ev.alpha + getScreenAngle()) % 360, true);
        } else if (Date.now() - startedAt > 900) {
          applyHeading((360 - ev.alpha + getScreenAngle()) % 360, false);
        }
      }
    };

    window.addEventListener('deviceorientationabsolute', onAbsolute as EventListener, true);
    window.addEventListener('deviceorientation', onStandard as EventListener, true);

    const fallbackTimer = window.setTimeout(() => {
      if (!gotReading) {
        if (userInitiatedCompass) {
          setCompassNotice('هذا الجهاز لا يحتوي على مستشعر بوصلة حي — استعن بزاوية القبلة بالنسبة للشمال.');
        }
        setCompassActive(false);
      }
    }, 2600);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('deviceorientationabsolute', onAbsolute as EventListener, true);
      window.removeEventListener('deviceorientation', onStandard as EventListener, true);
    };
  }, [compassActive, dailySchedule.qiblaBearing, userInitiatedCompass]);

  // Alignment check (±6° from top of phone pointing directly at Kaaba)
  const rawRelativeAngle =
    compassActive && deviceHeading !== null
      ? ((dailySchedule.qiblaBearing - deviceHeading) % 360 + 360) % 360
      : dailySchedule.qiblaBearing;
  const shortestAngleDiff =
    compassActive && deviceHeading !== null
      ? Math.min(rawRelativeAngle, 360 - rawRelativeAngle)
      : 999;
  const isAlignedToQibla = shortestAngleDiff <= 6;

  useEffect(() => {
    if (isAlignedToQibla && !wasAlignedRef.current) {
      wasAlignedRef.current = true;
      if ('vibrate' in navigator) {
        try {
          navigator.vibrate([20, 40, 20]);
        } catch {
          // Ignore
        }
      }
    } else if (!isAlignedToQibla) {
      wasAlignedRef.current = false;
    }
  }, [isAlignedToQibla]);

  const handleToggleCompass = useCallback(async () => {
    if (compassActive) {
      setCompassActive(false);
      setUserInitiatedCompass(false);
      setCompassNotice(null);
      return;
    }
    setUserInitiatedCompass(true);
    setCompassNotice(null);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setCompassNotice('البوصلة الحية غير مدعومة في هذا المتصفح.');
      return;
    }
    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (typeof DOE.requestPermission === 'function') {
      try {
        const perm = await DOE.requestPermission();
        if (perm !== 'granted') {
          setCompassNotice('يرجى السماح بالوصول إلى مستشعر الاتجاه لتفعيل البوصلة الحية.');
          return;
        }
      } catch {
        setCompassNotice('تعذر تفعيل مستشعر البوصلة على هذا الجهاز.');
        return;
      }
    }
    setCompassActive(true);
  }, [compassActive]);

  const handleDetectGPS = () => {
    if (!('geolocation' in navigator)) {
      setGeoError('المتصفح الحالي لا يدعم تحديد الموقع الجغرافي (GPS). يمكنك اختيار مدينتك يدوياً أدناه.');
      return;
    }
    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLat = Number(pos.coords.latitude.toFixed(4));
        const nextLng = Number(pos.coords.longitude.toFixed(4));
        const nearest = findNearestCity(nextLat, nextLng);
        if (nearest) {
          onUpdateLocation(`${nearest.nameAr} (موقعي)`, nextLat, nextLng, nearest.method);
        } else {
          // If inside Morocco bounding box, use Morocco calculation method automatically
          const inMorocco = nextLat >= 21 && nextLat <= 36 && nextLng >= -17 && nextLng <= -1;
          onUpdateLocation(
            `موقعي الحالي (${nextLat.toFixed(2)}, ${nextLng.toFixed(2)})`,
            nextLat,
            nextLng,
            inMorocco ? 'morocco' : method
          );
        }
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError('تم رفض إذن تحديد الموقع. يرجى تفعيل الموقع من إعدادات المتصفح أو اختيار مدينتك من القائمة.');
        } else {
          setGeoError('تعذر تحديد الموقع الجغرافي حالياً. يرجى المحاولة مرة أخرى أو اختيار مدينتك يدوياً.');
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const liveActive = compassActive && deviceHeading !== null;
  const displayedNeedleDeg = smoothNeedleDeg !== null ? smoothNeedleDeg : dailySchedule.qiblaBearing;

  return (
    <section className="space-y-5">
      {/* Hero Card — Next Prayer Countdown & GPS Location */}
      <div className="rounded-3xl bg-gradient-to-bl from-[#0B4232] via-[#105440] to-[#07291F] text-[#FFF9EC] p-5 sm:p-8 border-2 border-[#D4A843]/70 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4A843]/20 border border-[#E7C26B]/55 text-xs font-extrabold text-[#F4D992]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{cityName}</span>
              </span>
              {dailySchedule.hijriDateAr && (
                <span className="text-xs font-semibold text-[#E6DFCE]/90">
                  {dailySchedule.hijriDateAr} • {dailySchedule.gregorianDateAr}
                </span>
              )}
            </div>

            <h1 className="font-amiri text-3xl sm:text-4xl font-bold text-white">
              الصلاة القادمة: {nextEntry.nameAr}
            </h1>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs sm:text-sm text-[#E6DFCE]/90">المتبقي على الأذان:</span>
              <span
                dir="ltr"
                className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F4D992] tracking-wider tabular-nums"
              >
                {formatCountdown(remainingMs)}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/12 text-white">
                الساعة {formatClock(nextEntry.time, activeTimeZone)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDetectGPS}
                disabled={locating}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#D4A843] hover:bg-[#E5BC5B] text-[#07291F] text-xs sm:text-sm font-extrabold shadow-md transition-colors cursor-pointer disabled:opacity-60"
              >
                {locating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
                <span>{locating ? 'جارٍ تحديد موقعك...' : 'تحديد موقعي تلقائياً (GPS)'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCitySelector((v) => !v)}
                aria-expanded={showCitySelector}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/12 hover:bg-white/20 border border-[#E7C26B]/45 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#F4D992]" />
                <span>تغيير المدينة وطريقة الحساب</span>
              </button>
            </div>
          </div>

          {/* Ornamental Live Interactive Qibla Compass Card */}
          <div
            className={`flex flex-col items-center justify-center rounded-3xl p-4 sm:p-5 border transition-colors min-w-[13.5rem] ${
              isAlignedToQibla
                ? 'bg-emerald-900/60 border-emerald-400 shadow-[0_0_28px_rgba(52,211,153,0.4)]'
                : 'bg-black/22 border-[#E7C26B]/40'
            }`}
          >
            {/* Fixed Top Phone-Direction Marker */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div
                aria-hidden="true"
                className={`absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[6px] border-x-transparent border-t-[8px] z-10 transition-colors ${
                  isAlignedToQibla ? 'border-t-emerald-300' : 'border-t-[#F4D992]'
                }`}
              />

              {/* Rotating Compass Dial (North/East/South/West turns smoothly as you rotate your phone!) */}
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full absolute inset-0"
                style={{
                  transform: `rotate(${liveActive ? smoothDialDeg : 0}deg)`,
                  transition: liveActive ? 'transform 80ms linear' : 'transform 300ms ease'
                }}
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={isAlignedToQibla ? '#34D399' : 'rgba(244,217,146,0.38)'}
                  strokeWidth={isAlignedToQibla ? '3' : '2'}
                />
                <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(244,217,146,0.2)" strokeWidth="1" strokeDasharray="3 4" />
                {/* Cardinal ticks */}
                <line x1="60" y1="7" x2="60" y2="12" stroke="#F87171" strokeWidth="2.2" />
                <line x1="113" y1="60" x2="108" y2="60" stroke="#F4D992" strokeWidth="2" />
                <line x1="60" y1="113" x2="60" y2="108" stroke="rgba(244,217,146,0.5)" strokeWidth="1.5" />
                <line x1="7" y1="60" x2="12" y2="60" stroke="rgba(244,217,146,0.5)" strokeWidth="1.5" />
                {/* Arabic cardinal labels (ش=North, ق=East, ج=South, غ=West) */}
                <text x="60" y="22" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="800">ش</text>
                <text x="100" y="63.5" textAnchor="middle" fill="#F4D992" fontSize="9.5" fontWeight="800">ق</text>
                <text x="60" y="104" textAnchor="middle" fill="#E6DFCE" fontSize="9" fontWeight="700">ج</text>
                <text x="20" y="63.5" textAnchor="middle" fill="#E6DFCE" fontSize="9" fontWeight="700">غ</text>
              </svg>

              {/* Rotating Qibla Kaaba Needle (always points physically toward Makkah / East in Morocco!) */}
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full absolute inset-0 pointer-events-none"
                style={{
                  transform: `rotate(${displayedNeedleDeg}deg)`,
                  transition: liveActive ? 'transform 80ms linear' : 'transform 300ms ease'
                }}
                aria-hidden="true"
              >
                {/* Miniature Kaaba square emblem at tip of Qibla needle */}
                <rect
                  x="55"
                  y="14"
                  width="10"
                  height="10"
                  rx="1.5"
                  fill="#0A0A0A"
                  stroke={isAlignedToQibla ? '#34D399' : '#F4D992'}
                  strokeWidth="1.6"
                />
                <line x1="56" y1="17.5" x2="64" y2="17.5" stroke="#E5BC5B" strokeWidth="1.2" />
                <polygon
                  points="60,26 66,60 60,54 54,60"
                  fill={isAlignedToQibla ? '#34D399' : '#E5BC5B'}
                />
                <polygon points="60,94 64.5,60 60,65 55.5,60" fill="rgba(255,255,255,0.28)" />
                <circle
                  cx="60"
                  cy="60"
                  r="5"
                  fill="#0B4232"
                  stroke={isAlignedToQibla ? '#34D399' : '#E5BC5B'}
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="text-center mt-1.5 space-y-1">
              <span
                className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                  isAlignedToQibla ? 'text-emerald-300' : 'text-[#F4D992]'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                {isAlignedToQibla
                  ? 'القبلة أمامك مباشرة ✓'
                  : `اتجاه القبلة: ${dailySchedule.qiblaBearing}° (${bearingDirectionAr(dailySchedule.qiblaBearing)})`}
              </span>

              <span className="block text-[0.7rem] text-[#E6DFCE]/90 tabular-nums">
                {liveActive
                  ? `اتجاه الهاتف الآن: ${deviceHeading}° ${!compassIsAbsolute ? '• حرّك الهاتف بشكل 8 للمعايرة' : '• بوصلة حية'}`
                  : needsIosPermission
                    ? 'اضغط أدناه لتفعيل دوران البوصلة مع الهاتف'
                    : 'أدر الهاتف أفقياً لتوجيه السهم نحو الكعبة'}
              </span>

              <button
                type="button"
                onClick={handleToggleCompass}
                aria-pressed={compassActive}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[0.7rem] font-extrabold border transition-colors cursor-pointer ${
                  liveActive
                    ? 'bg-emerald-400/20 border-emerald-300/60 text-emerald-100'
                    : 'bg-white/10 hover:bg-white/20 border-[#E7C26B]/45 text-[#F4D992]'
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>{liveActive ? 'البوصلة الحية تعمل ✓' : 'تفعيل البوصلة الحية'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Geolocation or Compass Notice Banner */}
      {(geoError || compassNotice) && (
        <div
          role="alert"
          className="rounded-2xl bg-amber-500/15 border border-amber-500/50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{geoError || compassNotice}</span>
        </div>
      )}

      {/* Expandable City & Calculation Method Selector */}
      {showCitySelector && (
        <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 sm:p-5 shadow-md space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="prayer-city-select" className="block text-xs font-extrabold text-[var(--emerald-deep)]">
                اختر المدينة (مدن المغرب والعالم):
              </label>
              <select
                id="prayer-city-select"
                value={
                  MOROCCAN_AND_WORLD_CITIES.find(
                    (c) => Math.abs(c.lat - lat) < 0.05 && Math.abs(c.lng - lng) < 0.05
                  )?.id ?? ''
                }
                onChange={(e) => {
                  const chosen = MOROCCAN_AND_WORLD_CITIES.find((c) => c.id === e.target.value);
                  if (chosen) {
                    onUpdateLocation(chosen.nameAr, chosen.lat, chosen.lng, chosen.method);
                    setGeoError(null);
                  }
                }}
                className="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-ornate)] px-3 py-2.5 text-sm font-bold text-[var(--ink-primary)] cursor-pointer"
              >
                <option value="" disabled>
                  -- اختر مدينة --
                </option>
                <optgroup label="المملكة المغربية">
                  {MOROCCAN_AND_WORLD_CITIES.filter((c) => c.countryAr === 'المغرب').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameAr}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="مدن عربية وعالمية">
                  {MOROCCAN_AND_WORLD_CITIES.filter((c) => c.countryAr !== 'المغرب').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameAr} ({c.countryAr})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prayer-method-select" className="block text-xs font-extrabold text-[var(--emerald-deep)]">
                طريقة حساب المواقيت:
              </label>
              <select
                id="prayer-method-select"
                value={method}
                onChange={(e) => onUpdateMethod(e.target.value as PrayerMethodId)}
                className="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-ornate)] px-3 py-2.5 text-sm font-bold text-[var(--ink-primary)] cursor-pointer"
              >
                {PRAYER_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.labelAr}
                  </option>
                ))}
              </select>
              <p className="text-[0.7rem] text-[var(--ink-muted)]">
                {PRAYER_METHODS.find((m) => m.id === method)?.detailAr}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 6 Daily Prayer Times Ornamental Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {dailySchedule.entries.map((entry) => {
          const isNext = nextEntry.id === entry.id && !entry.isOptional;
          const isPassed = entry.time.getTime() <= nowMs;

          return (
            <div
              key={entry.id}
              className={`rounded-2xl p-4 border text-center transition-all flex flex-col items-center justify-between gap-2 ${
                isNext
                  ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[#D4A843] shadow-lg scale-[1.02]'
                  : entry.isOptional
                    ? 'bg-[var(--bg-subtle)]/65 text-[var(--ink-secondary)] border-[var(--border-subtle)]'
                    : isPassed
                      ? 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)] opacity-80'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-ornate)] shadow-sm'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isNext
                    ? 'bg-[#D4A843]/20 text-[#F4D992]'
                    : 'bg-[var(--gold-soft)] text-[var(--gold-primary)]'
                }`}
              >
                {entry.icon}
              </div>

              <div>
                <h2 className="font-amiri text-xl font-bold">{entry.nameAr}</h2>
                {isNext && (
                  <span className="inline-block text-[0.65rem] font-extrabold px-2 py-0.5 rounded-full bg-[#D4A843] text-[#07291F] mt-0.5">
                    القادمة
                  </span>
                )}
              </div>

              <span
                dir="ltr"
                className={`font-mono text-2xl font-extrabold tabular-nums ${
                  isNext ? 'text-[#F4D992]' : 'text-[var(--emerald-deep)]'
                }`}
              >
                {formatClock(entry.time, activeTimeZone)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Discreet Exact-Time Adhan Notifications Card (1 notification per prayer at exact time) */}
      <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-ornate)] p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                notifications.settings.enabled
                  ? 'bg-[var(--emerald-deep)] text-[#F4D992] border-[#D4A843]/70'
                  : 'bg-[var(--gold-soft)] text-[var(--gold-primary)] border-[var(--border-ornate)]'
              }`}
            >
              {notifications.settings.enabled ? (
                <Bell className="w-4 h-4" />
              ) : (
                <BellOff className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-[var(--emerald-deep)]">
                إشعارات الأذان الهادئة
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                إشعار واحد هادئ لكل صلاة عند دخول وقتها بالضبط (بدون إزعاج)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {notifications.settings.enabled && (
              <button
                type="button"
                onClick={notifications.sendTestNotification}
                className="px-3 py-1.5 rounded-xl bg-[var(--gold-soft)] hover:bg-[#D4A843] text-[var(--gold-primary)] hover:text-[#07291F] border border-[var(--border-ornate)] text-xs font-bold transition-colors cursor-pointer"
              >
                تجربة
              </button>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={notifications.settings.enabled}
              onClick={notifications.toggleEnabled}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                notifications.settings.enabled
                  ? 'bg-[var(--emerald-deep)] text-[#FFF9EC] border-[var(--emerald-deep)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:border-[var(--gold-primary)]'
              }`}
            >
              {notifications.settings.enabled ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#F4D992]" />
                  <span>مُفعَّلة</span>
                </>
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5" />
                  <span>تفعيل الإشعارات</span>
                </>
              )}
            </button>
          </div>
        </div>

        {notifications.settings.enabled && (
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-2">
              {OBLIGATORY_PRAYERS.map((p) => {
                const active = notifications.settings.prayers[p.id];
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => notifications.togglePrayer(p.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--emerald-soft)] border-[var(--emerald-rich)]/50 text-[var(--emerald-deep)]'
                        : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--ink-muted)] line-through'
                    }`}
                  >
                    <Bell className="w-3 h-3" />
                    <span>{p.nameAr}</span>
                  </button>
                );
              })}
            </div>

            {notifications.permission === 'denied' && (
              <p className="text-[0.72rem] font-semibold text-amber-800 dark:text-amber-300">
                إشعارات المتصفح محظورة حالياً؛ سيظهر لك التنبيه الهادئ داخل التطبيق عند دخول الوقت، ويمكنك السماح بالإشعارات من إعدادات المتصفح.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Footer Info Strip */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <RubStarIcon className="w-4 h-4 text-[var(--gold-primary)]" />
          الحساب الفلكي يعمل مباشرة على جهازك حتى بدون إنترنت.
        </span>
        <span className="inline-flex items-center gap-1 font-mono" dir="ltr">
          <Clock className="w-3.5 h-3.5 text-[var(--gold-primary)]" />
          {lat.toFixed(3)}, {lng.toFixed(3)}
        </span>
      </div>
    </section>
  );
};
