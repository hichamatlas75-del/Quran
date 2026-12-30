import { useEffect, useState, useCallback } from 'react';

type StoredScheme = 'light' | 'dark' | null;

function getSystemScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): StoredScheme {
  try {
    const value = localStorage.getItem('color-scheme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(scheme: StoredScheme, resolved: 'light' | 'dark') {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = scheme ?? 'light dark';
  }
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

export function useTheme() {
  const [storedScheme, setStoredScheme] = useState<StoredScheme>(() => readStoredScheme());
  const [systemScheme, setSystemScheme] = useState<'light' | 'dark'>(() => getSystemScheme());

  const resolvedTheme: 'light' | 'dark' = storedScheme ?? systemScheme;

  useEffect(() => {
    applyMetaScheme(storedScheme, resolvedTheme);
  }, [storedScheme, resolvedTheme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e: MediaQueryListEvent) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setStoredScheme(next);
      }
    };
    mq.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentRendered = storedScheme ?? systemScheme;
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';
    const nextStored: StoredScheme = target === systemScheme ? null : target;
    try {
      if (nextStored === null) {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', nextStored);
      }
    } catch {
      // Still apply in-memory even if storage is blocked
    }
    setStoredScheme(nextStored);
    applyMetaScheme(nextStored, target);
  }, [storedScheme, systemScheme]);

  const setExplicitTheme = useCallback((mode: 'system' | 'light' | 'dark') => {
    const nextStored: StoredScheme = mode === 'system' ? null : mode;
    try {
      if (nextStored === null) {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', nextStored);
      }
    } catch {
      // Ignore storage failures
    }
    setStoredScheme(nextStored);
    applyMetaScheme(nextStored, nextStored ?? systemScheme);
  }, [systemScheme]);

  return {
    resolvedTheme,
    themeSetting: storedScheme ?? 'system',
    toggleTheme,
    setExplicitTheme
  };
}
