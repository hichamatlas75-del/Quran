import {
  Coordinates,
  CalculationMethod,
  CalculationParameters,
  Madhab,
  PrayerTimes
} from 'adhan';
import type { PrayerMethodId } from '../types/quran';

export type ObligatoryPrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const OBLIGATORY_PRAYERS: { id: ObligatoryPrayerId; nameAr: string }[] = [
  { id: 'fajr', nameAr: 'الفجر' },
  { id: 'dhuhr', nameAr: 'الظهر' },
  { id: 'asr', nameAr: 'العصر' },
  { id: 'maghrib', nameAr: 'المغرب' },
  { id: 'isha', nameAr: 'العشاء' }
];

export function buildCalculationParams(method: PrayerMethodId): CalculationParameters {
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

export function formatPrayerClock(date: Date, timeZone?: string): string {
  try {
    return new Intl.DateTimeFormat('fr-MA', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      ...(timeZone ? { timeZone } : {})
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('fr-MA', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  }
}

export function computeObligatoryPrayerTimes(
  lat: number,
  lng: number,
  method: PrayerMethodId,
  date: Date
): { id: ObligatoryPrayerId; nameAr: string; time: Date }[] {
  const coords = new Coordinates(lat, lng);
  const params = buildCalculationParams(method);
  const pt = new PrayerTimes(coords, date, params);
  return [
    { id: 'fajr', nameAr: 'الفجر', time: pt.fajr },
    { id: 'dhuhr', nameAr: 'الظهر', time: pt.dhuhr },
    { id: 'asr', nameAr: 'العصر', time: pt.asr },
    { id: 'maghrib', nameAr: 'المغرب', time: pt.maghrib },
    { id: 'isha', nameAr: 'العشاء', time: pt.isha }
  ];
}
