import { useEffect, useMemo, useState, useCallback } from 'react';
import type { WarshAyah } from '../types/quran';

function normalizeArabicQuery(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useWarshData() {
  const [ayahs, setAyahs] = useState<WarshAyah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch('/data/warsh-mushaf.json');
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: WarshAyah[] = await res.json();
        if (!cancelled) {
          setAyahs(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError('تعذر تحميل نص المصحف الشريف. يرجى التحقق من الاتصال وإعادة المحاولة.');
          console.error('Failed to load Warsh dataset:', err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const byHizb = useMemo(() => {
    const map = new Map<number, WarshAyah[]>();
    for (const a of ayahs) {
      const arr = map.get(a.h);
      if (arr) arr.push(a);
      else map.set(a.h, [a]);
    }
    return map;
  }, [ayahs]);

  const bySurah = useMemo(() => {
    const map = new Map<number, WarshAyah[]>();
    for (const a of ayahs) {
      const arr = map.get(a.s);
      if (arr) arr.push(a);
      else map.set(a.s, [a]);
    }
    return map;
  }, [ayahs]);

  const byId = useMemo(() => {
    const map = new Map<number, WarshAyah>();
    for (const a of ayahs) {
      map.set(a.id, a);
    }
    return map;
  }, [ayahs]);

  const searchAyahs = useCallback(
    (query: string, limit = 40): WarshAyah[] => {
      const norm = normalizeArabicQuery(query);
      if (norm.length < 2) return [];
      const results: WarshAyah[] = [];
      for (let i = 0; i < ayahs.length; i++) {
        if (ayahs[i].plain.includes(norm)) {
          results.push(ayahs[i]);
          if (results.length >= limit) break;
        }
      }
      return results;
    },
    [ayahs]
  );

  return {
    ayahs,
    byHizb,
    bySurah,
    byId,
    loading,
    error,
    searchAyahs
  };
}
