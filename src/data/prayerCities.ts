import type { CityPreset, PrayerMethodId } from '../types/quran';

export const PRAYER_METHODS: { id: PrayerMethodId; labelAr: string; detailAr: string }[] = [
  { id: 'morocco', labelAr: 'المغرب — وزارة الأوقاف والشؤون الإسلامية', detailAr: 'الفجر 19° • العشاء 17° (+5د الظهر والمغرب)' },
  { id: 'mwl', labelAr: 'رابطة العالم الإسلامي (MWL)', detailAr: 'الفجر 18° • العشاء 17°' },
  { id: 'umm_al_qura', labelAr: 'أم القرى (مكة المكرمة)', detailAr: 'الفجر 18.5° • العشاء 90 دقيقة' },
  { id: 'egypt', labelAr: 'الهيئة المصرية العامة للمساحة', detailAr: 'الفجر 19.5° • العشاء 17.5°' },
  { id: 'uoif', labelAr: 'فرنسا وأوروبا (UOIF)', detailAr: 'الفجر 12° • العشاء 12°' },
  { id: 'isna', labelAr: 'أمريكا الشمالية (ISNA)', detailAr: 'الفجر 15° • العشاء 15°' }
];

export const MOROCCAN_AND_WORLD_CITIES: CityPreset[] = [
  // المدن المغربية
  { id: 'casablanca', nameAr: 'الدار البيضاء', countryAr: 'المغرب', lat: 33.5731, lng: -7.5898, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'rabat', nameAr: 'الرباط', countryAr: 'المغرب', lat: 34.0209, lng: -6.8416, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'marrakech', nameAr: 'مراكش', countryAr: 'المغرب', lat: 31.6295, lng: -7.9811, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'fes', nameAr: 'فاس', countryAr: 'المغرب', lat: 34.0331, lng: -5.0003, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'tanger', nameAr: 'طنجة', countryAr: 'المغرب', lat: 35.7595, lng: -5.834, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'agadir', nameAr: 'أكادير', countryAr: 'المغرب', lat: 30.4278, lng: -9.5981, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'oujda', nameAr: 'وجدة', countryAr: 'المغرب', lat: 34.6814, lng: -1.9086, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'meknes', nameAr: 'مكناس', countryAr: 'المغرب', lat: 33.8935, lng: -5.5473, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'tetouan', nameAr: 'تطوان', countryAr: 'المغرب', lat: 35.5889, lng: -5.3626, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'kenitra', nameAr: 'القنيطرة', countryAr: 'المغرب', lat: 34.261, lng: -6.5802, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'safi', nameAr: 'آسفي', countryAr: 'المغرب', lat: 32.2994, lng: -9.2372, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'el-jadida', nameAr: 'الجديدة', countryAr: 'المغرب', lat: 33.2316, lng: -8.5007, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'beni-mellal', nameAr: 'بني ملال', countryAr: 'المغرب', lat: 32.3373, lng: -6.3498, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'nador', nameAr: 'الناظور', countryAr: 'المغرب', lat: 35.1681, lng: -2.9335, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'taza', nameAr: 'تازة', countryAr: 'المغرب', lat: 34.2133, lng: -4.0103, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'settat', nameAr: 'سطات', countryAr: 'المغرب', lat: 33.001, lng: -7.6166, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'khouribga', nameAr: 'خريبكة', countryAr: 'المغرب', lat: 32.8811, lng: -6.9063, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'ouarzazate', nameAr: 'ورزازات', countryAr: 'المغرب', lat: 30.9189, lng: -6.8934, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'errachidia', nameAr: 'الراشيدية', countryAr: 'المغرب', lat: 31.9314, lng: -4.4244, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'laayoune', nameAr: 'العيون', countryAr: 'المغرب', lat: 27.1536, lng: -13.2033, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'dakhla', nameAr: 'الداخلة', countryAr: 'المغرب', lat: 23.6848, lng: -15.9579, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'al-hoceima', nameAr: 'الحسيمة', countryAr: 'المغرب', lat: 35.2517, lng: -3.9372, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'essaouira', nameAr: 'الصويرة', countryAr: 'المغرب', lat: 31.5085, lng: -9.7595, method: 'morocco', timeZone: 'Africa/Casablanca' },
  { id: 'larache', nameAr: 'العرائش', countryAr: 'المغرب', lat: 35.1932, lng: -6.1557, method: 'morocco', timeZone: 'Africa/Casablanca' },

  // مدن عربية وعالمية شائعة
  { id: 'makkah', nameAr: 'مكة المكرمة', countryAr: 'السعودية', lat: 21.4225, lng: 39.8262, method: 'umm_al_qura', timeZone: 'Asia/Riyadh' },
  { id: 'madinah', nameAr: 'المدينة المنورة', countryAr: 'السعودية', lat: 24.4672, lng: 39.6111, method: 'umm_al_qura', timeZone: 'Asia/Riyadh' },
  { id: 'algiers', nameAr: 'الجزائر', countryAr: 'الجزائر', lat: 36.7538, lng: 3.0588, method: 'mwl', timeZone: 'Africa/Algiers' },
  { id: 'tunis', nameAr: 'تونس', countryAr: 'تونس', lat: 36.8065, lng: 10.1815, method: 'mwl', timeZone: 'Africa/Tunis' },
  { id: 'cairo', nameAr: 'القاهرة', countryAr: 'مصر', lat: 30.0444, lng: 31.2357, method: 'egypt', timeZone: 'Africa/Cairo' },
  { id: 'paris', nameAr: 'باريس', countryAr: 'فرنسا', lat: 48.8566, lng: 2.3522, method: 'uoif', timeZone: 'Europe/Paris' },
  { id: 'brussels', nameAr: 'بروكسل', countryAr: 'بلجيكا', lat: 50.8503, lng: 4.3517, method: 'uoif', timeZone: 'Europe/Brussels' },
  { id: 'madrid', nameAr: 'مدريد', countryAr: 'إسبانيا', lat: 40.4168, lng: -3.7038, method: 'mwl', timeZone: 'Europe/Madrid' },
  { id: 'london', nameAr: 'لندن', countryAr: 'بريطانيا', lat: 51.5074, lng: -0.1278, method: 'mwl', timeZone: 'Europe/London' },
  { id: 'montreal', nameAr: 'مونتريال', countryAr: 'كندا', lat: 45.5017, lng: -73.5673, method: 'isna', timeZone: 'America/Toronto' }
];

// Find nearest known city (within 90km) to give a friendly label for GPS coordinates
export function findNearestCity(lat: number, lng: number): CityPreset | null {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  let best: CityPreset | null = null;
  let bestDistKm = Infinity;

  for (const city of MOROCCAN_AND_WORLD_CITIES) {
    const dLat = toRad(city.lat - lat);
    const dLng = toRad(city.lng - lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat)) * Math.cos(toRad(city.lat)) * Math.sin(dLng / 2) ** 2;
    const distKm = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (distKm < bestDistKm) {
      bestDistKm = distKm;
      best = city;
    }
  }

  return bestDistKm <= 90 ? best : null;
}
