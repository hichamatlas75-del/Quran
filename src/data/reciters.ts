import type { WarshReciter } from '../types/quran';

export const WARSH_RECITERS: WarshReciter[] = [
  // Synchronized Ayah-by-Ayah Warsh Reciters (live verse highlighting & exact Hizb playback)
  {
    id: 'yassin-ayah',
    nameAr: 'الشيخ ياسين الجزائري',
    originAr: 'الجزائر',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/',
    featured: true
  },
  {
    id: 'dosari-ayah',
    nameAr: 'الشيخ إبراهيم الدوسري',
    originAr: 'السعودية',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_ibrahim_aldosary_128kbps/',
    featured: true
  },
  {
    id: 'abdulbasit-ayah',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    originAr: 'مصر',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/'
  },
  // Renowned Moroccan & Classic Warsh Full-Surah Reciters (MP3Quran CDN)
  {
    id: 'omar-qazabri',
    nameAr: 'الشيخ عمر القزابري',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    baseUrl: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/',
    featured: true
  },
  {
    id: 'laayoun-kouchi',
    nameAr: 'الشيخ العيون الكوشي',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    baseUrl: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/',
    featured: true
  },
  {
    id: 'abdelmoujib-benkirane',
    nameAr: 'الشيخ عبد المجيب بنكيران',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/'
  },
  {
    id: 'abdulkareem-edghouch',
    nameAr: 'الشيخ عبد الكريم الدغوش',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdulkareem-edghouch/r1/'
  },
  {
    id: 'mahmoud-husary-warsh',
    nameAr: 'الشيخ محمود خليل الحصري',
    originAr: 'مصر',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    baseUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r3/',
    featured: true
  }
];

export function buildAyahAudioUrl(reciter: WarshReciter, hafsSurah: number, hafsAyah: number): string {
  const sss = String(hafsSurah).padStart(3, '0');
  const aaa = String(hafsAyah).padStart(3, '0');
  return `${reciter.baseUrl}${sss}${aaa}.mp3`;
}

export function buildSurahAudioUrl(reciter: WarshReciter, surahNumber: number): string {
  const sss = String(surahNumber).padStart(3, '0');
  return `${reciter.baseUrl}${sss}.mp3`;
}
