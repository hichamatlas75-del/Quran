import type { WarshReciter } from '../types/quran';

export const WARSH_RECITERS: WarshReciter[] = [
  // Synchronized Ayah-by-Ayah Warsh Reciters (live verse highlighting & exact Hizb playback)
  {
    id: 'yassin-ayah',
    nameAr: 'الشيخ ياسين الجزائري',
    originAr: 'الجزائر',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    riwayah: 'warsh',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/',
    featured: true
  },
  {
    id: 'dosari-ayah',
    nameAr: 'الشيخ إبراهيم الدوسري',
    originAr: 'السعودية',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    riwayah: 'warsh',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_ibrahim_aldosary_128kbps/',
    featured: true
  },
  {
    id: 'abdulbasit-ayah',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    originAr: 'مصر',
    styleAr: 'تلاوة متزامنة آية بآية — ورش عن نافع',
    mode: 'ayah',
    riwayah: 'warsh',
    baseUrl: 'https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/'
  },
  // Synchronized Ayah-by-Ayah Renowned Reciters (Saad Al-Ghamdi, Saud Al-Shuraim, Abdulrahman Al-Sudais)
  {
    id: 'saad-alghamdi-ayah',
    nameAr: 'الشيخ سعد الغامدي',
    originAr: 'السعودية',
    styleAr: 'تلاوة متزامنة آية بآية — حفص',
    mode: 'ayah',
    riwayah: 'hafs',
    baseUrl: 'https://everyayah.com/data/Ghamadi_40kbps/',
    featured: true
  },
  {
    id: 'saud-shuraim-ayah',
    nameAr: 'الشيخ سعود الشريم',
    originAr: 'السعودية',
    styleAr: 'تلاوة متزامنة آية بآية — حفص',
    mode: 'ayah',
    riwayah: 'hafs',
    baseUrl: 'https://everyayah.com/data/Saood_ash-Shuraym_128kbps/',
    featured: true
  },
  {
    id: 'abdulrahman-sudais-ayah',
    nameAr: 'الشيخ عبد الرحمن السديس',
    originAr: 'السعودية',
    styleAr: 'تلاوة متزامنة آية بآية — حفص',
    mode: 'ayah',
    riwayah: 'hafs',
    baseUrl: 'https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/',
    featured: true
  },
  // Renowned Moroccan & Classic Warsh Full-Surah Reciters (MP3Quran CDN)
  {
    id: 'omar-qazabri',
    nameAr: 'الشيخ عمر القزابري',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    riwayah: 'warsh',
    baseUrl: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/',
    featured: true
  },
  {
    id: 'laayoun-kouchi',
    nameAr: 'الشيخ العيون الكوشي',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    riwayah: 'warsh',
    baseUrl: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/',
    featured: true
  },
  {
    id: 'abdelmoujib-benkirane',
    nameAr: 'الشيخ عبد المجيب بنكيران',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    riwayah: 'warsh',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/'
  },
  {
    id: 'abdulkareem-edghouch',
    nameAr: 'الشيخ عبد الكريم الدغوش',
    originAr: 'المغرب',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    riwayah: 'warsh',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdulkareem-edghouch/r1/'
  },
  {
    id: 'mahmoud-husary-warsh',
    nameAr: 'الشيخ محمود خليل الحصري',
    originAr: 'مصر',
    styleAr: 'تلاوة السورة كاملة — ورش عن نافع',
    mode: 'surah',
    riwayah: 'warsh',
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
