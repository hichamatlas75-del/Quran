import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const DIST_DIR = path.join(__dirname, 'dist');

app.disable('x-powered-by');
app.use(compression());

// In-memory LRU-like cache for MP3Quran millisecond ayah timing lookups
const timingCache = new Map();

app.get('/api/ayat-timing', async (req, res) => {
  const surah = Number(req.query.surah);
  const read = Number(req.query.read);
  if (!Number.isInteger(surah) || surah < 1 || surah > 114 || !Number.isInteger(read) || read <= 0) {
    res.status(400).json({ error: 'Invalid surah or read parameter' });
    return;
  }

  const key = `${read}:${surah}`;
  if (timingCache.has(key)) {
    res.setHeader('Cache-Control', 'public, max-age=604800');
    res.json(timingCache.get(key));
    return;
  }

  try {
    const upstream = await fetch(
      `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${read}`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: 'Upstream timing fetch failed' });
      return;
    }
    const raw = await upstream.json();
    // Strip heavy SVG polygon coordinates to keep payload tiny (~3KB instead of ~80KB)
    const compact = Array.isArray(raw)
      ? raw.map((item) => ({
          a: Number(item.ayah),
          s: Number(item.start_time),
          e: Number(item.end_time)
        }))
      : [];

    if (timingCache.size > 600) {
      const oldestKey = timingCache.keys().next().value;
      if (oldestKey) timingCache.delete(oldestKey);
    }
    timingCache.set(key, compact);
    res.setHeader('Cache-Control', 'public, max-age=604800');
    res.json(compact);
  } catch (err) {
    console.error('Timing proxy error:', err);
    res.status(502).json({ error: 'Timing service temporarily unavailable' });
  }
});

// Cache static assets cleanly while keeping HTML fresh for PWA updates
app.use(
  express.static(DIST_DIR, {
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html') || filePath.endsWith('sw.js') || filePath.endsWith('manifest.webmanifest')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

// Health check endpoint
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// SPA fallback
app.get('/{*splat}', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
