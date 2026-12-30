import React, { useState, useEffect, useMemo } from 'react';
import {
  Coordinates,
  CalculationMethod,
  CalculationParameters,
  Madhab,
  PrayerTimes,
  Qibla
} from 'adhan';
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
  SlidersHorizontal
} from 'lucide-react';
import type { PrayerMethodId } from '../types/quran';
import {
  MOROCCAN_AND_WORLD_CITIES,
  PRAYER_METHODS,
  findNearestCity
} from '../data/prayerCities';
import { RubStarIcon } from './Ornaments';

interface PrayerTimesViewProps {
  cityName: string;
  lat: number;
  lng: number;
  method: PrayerMethodId;
  onUpdateLocation: (cityName: string, lat: number, lng: number, method?: PrayerMethodId) => void;
  onUpdateMethod: (method: PrayerMethodId) => void;
}

function buildCalculationParams(method: PrayerMethodId): CalculationParameters {
  switch (method) {
    case 'morocco': {
      // Official Moroccan Ministry of Habous parameters (Fajr 19°, Isha 17°, +5m Dhuhr & Maghrib caution)
      const params = new CalculationParameters('Other', 19, 17);
      params.madhab = Madhab.Shafi;
      params.adjustments.dhuhr = 5;
      params.adjustments.maghrib = 5;
      return params;
    }
    case 'umm_al_qura':
      return CalculationMethod.UmmAlQura();
    case 'egypt':
      return CalculationMethod.Egyptian();
    case 'uoif': {
      const params = new CalculationParameters('Other', 12, 12);
      params.madhab = Madhab.Shafi;
      return params;
    }
    case 'isna':
      return CalculationMethod.NorthAmerica();
    case 'mwl':
    default:
      return CalculationMethod.MuslimWorldLeague();
  }
}

function formatClock(date: Date): string {
  return new Intl.DateTimeFormat('fr-MA', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date);
}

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

export const PrayerTimesView: React.FC<PrayerTimesViewProps> = ({
  cityName,
  lat,
  lng,
  method,
  onUpdateLocation,
  onUpdateMethod
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [showCitySelector, setShowCitySelector] = useState(false);

  // Live 1-second timer for next-prayer countdown
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const computed = useMemo(() => {
    const coords = new Coordinates(lat, lng);
    const params = buildCalculationParams(method);
    const todayTimes = new PrayerTimes(coords, now, params);

    const tomorrowDate = new Date(now);
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrowTimes = new PrayerTimes(coords, tomorrowDate, params);

    const entries = [
      { id: 'fajr', nameAr: 'الفجر', time: todayTimes.fajr, icon: <Moon className="w-5 h-5" /> },
      { id: 'sunrise', nameAr: 'الشروق', time: todayTimes.sunrise, icon: <Sunrise className="w-5 h-5" />, isOptional: true },
      { id: 'dhuhr', nameAr: 'الظهر', time: todayTimes.dhuhr, icon: <Sun className="w-5 h-5" /> },
      { id: 'asr', nameAr: 'العصر', time: todayTimes.asr, icon: <Sun className="w-5 h-5 opacity-80" /> },
      { id: 'maghrib', nameAr: 'المغرب', time: todayTimes.maghrib, icon: <Sunset className="w-5 h-5" /> },
      { id: 'isha', nameAr: 'العشاء', time: todayTimes.isha, icon: <Moon className="w-5 h-5" /> }
    ];

    const obligatory = entries.filter((e) => !e.isOptional);
    let nextEntry = obligatory.find((e) => e.time.getTime() > now.getTime());
    if (!nextEntry) {
      nextEntry = { id: 'fajr', nameAr: 'الفجر (غداً)', time: tomorrowTimes.fajr, icon: <Moon className="w-5 h-5" /> };
    }

    const remainingMs = Math.max(0, nextEntry.time.getTime() - now.getTime());
    const qiblaBearing = Math.round(Qibla(coords));

    return {
      entries,
      nextEntry,
      remainingMs,
      qiblaBearing
    };
  }, [lat, lng, method, now]);

  const hijriDateAr = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('ar-MA-u-ca-islamic-umalqura-nu-latn', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(now);
    } catch {
      return '';
    }
  }, [now]);

  const gregorianDateAr = useMemo(() => {
    return new Intl.DateTimeFormat('ar-MA-u-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(now);
  }, [now]);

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
              {hijriDateAr && (
                <span className="text-xs font-semibold text-[#E6DFCE]/90">
                  {hijriDateAr} • {gregorianDateAr}
                </span>
              )}
            </div>

            <h1 className="font-amiri text-3xl sm:text-4xl font-bold text-white">
              الصلاة القادمة: {computed.nextEntry.nameAr}
            </h1>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs sm:text-sm text-[#E6DFCE]/90">المتبقي على الأذان:</span>
              <span
                dir="ltr"
                className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F4D992] tracking-wider tabular-nums"
              >
                {formatCountdown(computed.remainingMs)}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/12 text-white">
                الساعة {formatClock(computed.nextEntry.time)}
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

          {/* Ornamental Qibla Compass Card */}
          <div className="flex flex-col items-center justify-center bg-black/22 rounded-3xl p-4 sm:p-5 border border-[#E7C26B]/40 min-w-[11rem]">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(244,217,146,0.3)" strokeWidth="2" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(244,217,146,0.18)" strokeWidth="1" strokeDasharray="3 4" />
                <text x="60" y="18" textAnchor="middle" fill="#F4D992" fontSize="9" fontWeight="700">ش</text>
                <text x="104" y="63" textAnchor="middle" fill="#F4D992" fontSize="9" fontWeight="700">ق</text>
                <text x="60" y="109" textAnchor="middle" fill="#F4D992" fontSize="9" fontWeight="700">ج</text>
                <text x="16" y="63" textAnchor="middle" fill="#F4D992" fontSize="9" fontWeight="700">غ</text>
                <g transform={`rotate(${computed.qiblaBearing} 60 60)`}>
                  <polygon points="60,20 66,60 60,54 54,60" fill="#E5BC5B" />
                  <polygon points="60,96 65,60 60,65 55,60" fill="rgba(255,255,255,0.3)" />
                  <circle cx="60" cy="60" r="5" fill="#0B4232" stroke="#E5BC5B" strokeWidth="2" />
                </g>
              </svg>
            </div>
            <div className="text-center mt-1">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#F4D992]">
                <Compass className="w-3.5 h-3.5" />
                اتجاه القبلة: {computed.qiblaBearing}°
              </span>
              <span className="block text-[0.7rem] text-[#E6DFCE]/85">
                {bearingDirectionAr(computed.qiblaBearing)} نحو الكعبة
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Geolocation Error Banner */}
      {geoError && (
        <div
          role="alert"
          className="rounded-2xl bg-amber-500/15 border border-amber-500/50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{geoError}</span>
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
        {computed.entries.map((entry) => {
          const isNext = computed.nextEntry.id === entry.id && !entry.isOptional;
          const isPassed = entry.time.getTime() <= now.getTime();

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
                {formatClock(entry.time)}
              </span>
            </div>
          );
        })}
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
