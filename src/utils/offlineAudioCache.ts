import type { WarshReciter } from '../types/quran';
import { buildSurahAudioUrl } from '../data/reciters';

const AUDIO_CACHE_NAME = 'mushaf-warsh-audio-v1';
const TIMING_CACHE_NAME = 'mushaf-warsh-timing-v1';

// Keep ready-to-use synchronous Blob URLs for cached MP3s so audio.play() stays 100% iOS gesture-safe
const activeBlobUrls = new Map<string, string>();

export function isOfflineAudioSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

export function getSyncBlobUrl(audioUrl: string): string | null {
  return activeBlobUrls.get(audioUrl) ?? null;
}

export async function warmBlobUrlIfCached(audioUrl: string): Promise<string | null> {
  if (!isOfflineAudioSupported()) return null;
  const existing = activeBlobUrls.get(audioUrl);
  if (existing) return existing;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const match = await cache.match(audioUrl);
    if (!match) return null;
    const blob = await match.blob();
    const objUrl = URL.createObjectURL(blob);
    // Keep at most 16 live blob URLs in memory to avoid unbounded RAM usage
    if (activeBlobUrls.size >= 16) {
      const oldestKey = activeBlobUrls.keys().next().value;
      if (oldestKey) {
        const oldUrl = activeBlobUrls.get(oldestKey);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        activeBlobUrls.delete(oldestKey);
      }
    }
    activeBlobUrls.set(audioUrl, objUrl);
    return objUrl;
  } catch {
    return null;
  }
}

export async function getCachedTiming(readId: number, surah: number): Promise<unknown[] | null> {
  if (!isOfflineAudioSupported()) return null;
  try {
    const cache = await caches.open(TIMING_CACHE_NAME);
    const key = `/api/ayat-timing?surah=${surah}&read=${readId}`;
    const match = await cache.match(key);
    if (!match) return null;
    const json = await match.json();
    return Array.isArray(json) ? json : null;
  } catch {
    return null;
  }
}

export async function storeCachedTiming(readId: number, surah: number, data: unknown[]): Promise<void> {
  if (!isOfflineAudioSupported() || data.length === 0) return;
  try {
    const cache = await caches.open(TIMING_CACHE_NAME);
    const key = `/api/ayat-timing?surah=${surah}&read=${readId}`;
    await cache.put(
      key,
      new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
      })
    );
  } catch {
    // Ignore storage quota issues
  }
}

export async function checkHizbAudioCached(
  reciter: WarshReciter,
  surahNumbers: number[]
): Promise<boolean> {
  if (!isOfflineAudioSupported() || surahNumbers.length === 0) return false;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    for (const s of surahNumbers) {
      const url = buildSurahAudioUrl(reciter, s);
      const hit = await cache.match(url);
      if (!hit) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function downloadHizbAudioOffline(
  reciter: WarshReciter,
  surahNumbers: number[],
  onProgress?: (completed: number, total: number) => void
): Promise<void> {
  if (!isOfflineAudioSupported()) {
    throw new Error('المتصفح الحالي لا يدعم حفظ الصوت محلياً.');
  }
  const uniqueSurahs = Array.from(new Set(surahNumbers));
  const total = uniqueSurahs.length;
  const audioCache = await caches.open(AUDIO_CACHE_NAME);

  let completed = 0;
  for (const surah of uniqueSurahs) {
    const audioUrl = buildSurahAudioUrl(reciter, surah);
    const existing = await audioCache.match(audioUrl);
    if (!existing) {
      const res = await fetch(audioUrl, { mode: 'cors' });
      if (!res.ok) {
        throw new Error(`تعذر تحميل صوت السورة ${surah}`);
      }
      await audioCache.put(audioUrl, res.clone());
    }
    // Warm blob URL for instant offline playback
    await warmBlobUrlIfCached(audioUrl);

    // Also cache exact millisecond timing JSON for this surah + reciter
    const timingUrls = [
      `/api/ayat-timing?surah=${surah}&read=${reciter.timingReadId}`,
      `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${reciter.timingReadId}`
    ];
    for (const tUrl of timingUrls) {
      try {
        const tRes = await fetch(tUrl);
        if (!tRes.ok) continue;
        const json = await tRes.json();
        if (Array.isArray(json) && json.length > 0) {
          const compact = json.map((item: Record<string, unknown>) => ({
            a: Number(item.a ?? item.ayah),
            s: Number(item.s ?? item.start_time),
            e: Number(item.e ?? item.end_time)
          }));
          await storeCachedTiming(reciter.timingReadId, surah, compact);
          break;
        }
      } catch {
        // Try fallback URL
      }
    }

    completed++;
    onProgress?.(completed, total);
  }
}

export async function removeHizbAudioOffline(
  reciter: WarshReciter,
  surahNumbers: number[]
): Promise<void> {
  if (!isOfflineAudioSupported()) return;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    for (const s of surahNumbers) {
      const url = buildSurahAudioUrl(reciter, s);
      await cache.delete(url);
      const blobUrl = activeBlobUrls.get(url);
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
        activeBlobUrls.delete(url);
      }
    }
  } catch {
    // Ignore
  }
}
