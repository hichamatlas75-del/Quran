import type { WarshAyah } from '../types/quran';
import { WARSH_SURAHS } from '../data/warshMeta';
import { toArabicDigits } from '../components/Ornaments';

function wrapArabicLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRubStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-r, -r, r * 2, r * 2);
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-r, -r, r * 2, r * 2);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export async function shareAyahAsImage(ayah: WarshAyah): Promise<'shared' | 'downloaded'> {
  if ('fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const surahName = WARSH_SURAHS[ayah.s - 1]?.nameAr ?? '';
  const width = 1080;
  const paddingX = 110;
  const maxTextWidth = width - paddingX * 2;

  // Dynamic font size so short and long verses both look balanced and royal
  const charCount = ayah.txt.length;
  const fontSize = charCount > 320 ? 38 : charCount > 190 ? 46 : charCount > 90 ? 54 : 62;
  const lineHeight = Math.round(fontSize * 1.95);

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) throw new Error('Canvas 2D unavailable');

  mCtx.font = `400 ${fontSize}px "KFGQPC Warsh", "Amiri", serif`;
  const wrappedLines = wrapArabicLines(mCtx, `﴿ ${ayah.txt} ﴾`, maxTextWidth);

  const textBlockHeight = wrappedLines.length * lineHeight;
  const height = Math.max(1080, Math.min(1800, textBlockHeight + 480));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  // Royal Moroccan Emerald Gradient Background
  const bg = ctx.createRadialGradient(width / 2, height * 0.42, 80, width / 2, height / 2, Math.max(width, height) * 0.72);
  bg.addColorStop(0, '#125541');
  bg.addColorStop(0.6, '#0B3E2F');
  bg.addColorStop(1, '#06241B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Antique Gold Double Frame
  ctx.strokeStyle = '#D4A843';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.strokeStyle = 'rgba(212, 168, 67, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  // Corner Rub Stars
  drawRubStar(ctx, 84, 84, 14, 'rgba(244, 217, 146, 0.75)');
  drawRubStar(ctx, width - 84, 84, 14, 'rgba(244, 217, 146, 0.75)');
  drawRubStar(ctx, 84, height - 84, 14, 'rgba(244, 217, 146, 0.75)');
  drawRubStar(ctx, width - 84, height - 84, 14, 'rgba(244, 217, 146, 0.75)');

  // Top Header Ornament
  drawRubStar(ctx, width / 2, 118, 20, '#E7C26B');
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#F4D992';
  ctx.font = '700 30px "Amiri", "Cairo", serif';
  ctx.fillText('المصحف المغربي • رواية ورش عن نافع', width / 2, 182);

  // Decorative Gold Line under Header
  const lineGrad = ctx.createLinearGradient(width * 0.2, 0, width * 0.8, 0);
  lineGrad.addColorStop(0, 'rgba(212, 168, 67, 0)');
  lineGrad.addColorStop(0.5, 'rgba(244, 217, 146, 0.8)');
  lineGrad.addColorStop(1, 'rgba(212, 168, 67, 0)');
  ctx.fillStyle = lineGrad;
  ctx.fillRect(width * 0.2, 214, width * 0.6, 2);

  // Quranic Ayah Text in Warsh Calligraphy
  ctx.fillStyle = '#FFF9EC';
  ctx.font = `400 ${fontSize}px "KFGQPC Warsh", "Amiri", serif`;
  const startY = Math.round((height - textBlockHeight) / 2) + Math.round(lineHeight / 2) + 12;
  wrappedLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight);
  });

  // Bottom Gold Divider & Surah Reference Badge
  const footerLineY = height - 186;
  ctx.fillStyle = lineGrad;
  ctx.fillRect(width * 0.22, footerLineY, width * 0.56, 2);

  ctx.fillStyle = '#F4D992';
  ctx.font = '700 34px "Amiri", "Cairo", serif';
  ctx.fillText(
    `سورة ${surahName} — آية ${toArabicDigits(ayah.a)} • الحزب ${toArabicDigits(ayah.h)}`,
    width / 2,
    height - 134
  );

  ctx.fillStyle = 'rgba(230, 223, 206, 0.68)';
  ctx.font = '600 22px "Cairo", sans-serif';
  ctx.direction = 'ltr';
  ctx.fillText('quran-60hizb.cloud.run', width / 2, height - 86);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to render PNG blob'))),
      'image/png'
    );
  });

  const fileName = `mushaf-warsh-s${ayah.s}-a${ayah.a}.png`;
  const file = new File([blob], fileName, { type: 'image/png' });

  // Prefer native Web Share with file attachment (opens WhatsApp directly as an image on Android & iOS!)
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: `سورة ${surahName} — آية ${toArabicDigits(ayah.a)}`,
        text: `سورة ${surahName} (آية ${toArabicDigits(ayah.a)}) • https://quran-60hizb.cloud.run/mushaf`
      });
      return 'shared';
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return 'shared';
      }
      // Fallback to direct download if share failed
    }
  }

  // Desktop / fallback: trigger clean PNG image download
  const objUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
  return 'downloaded';
}
