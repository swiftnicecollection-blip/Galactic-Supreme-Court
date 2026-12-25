import { CASE_DATA } from './cases';
import type { BestCardRecord, JurorMoods, VerdictEnding } from './types';

export interface CertificatePayload {
  ending: VerdictEnding;
  survivalScore: number;
  moods: JurorMoods;
  bestCard: BestCardRecord;
  crossExamCount: number;
  totalCounts: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): void {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

/**
 * Generates a sharp 1200x630 PNG Verdict Certificate on an offscreen canvas
 * and returns a data URL (or triggers instant browser download).
 */
export function renderVerdictCertificateDataUrl(payload: CertificatePayload): string {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Deep obsidian radial background
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.35, 80, W * 0.5, H * 0.5, 760);
  bg.addColorStop(0, '#101B3B');
  bg.addColorStop(0.6, '#090F22');
  bg.addColorStop(1, '#05070F');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle deterministic star dots
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 110; i += 1) {
    const sx = rand() * W;
    const sy = rand() * H;
    const sr = 0.7 + rand() * 1.6;
    ctx.fillStyle = `rgba(241, 245, 249, ${0.15 + rand() * 0.5})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer panel border & glowing accent brackets
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 22);
  ctx.stroke();

  const bLen = 44;
  ctx.strokeStyle = payload.ending.color;
  ctx.lineWidth = 4;
  // Top-left
  ctx.beginPath();
  ctx.moveTo(34, 34 + bLen);
  ctx.lineTo(34, 34);
  ctx.lineTo(34 + bLen, 34);
  // Top-right
  ctx.moveTo(W - 34 - bLen, 34);
  ctx.lineTo(W - 34, 34);
  ctx.lineTo(W - 34, 34 + bLen);
  // Bottom-left
  ctx.moveTo(34, H - 34 - bLen);
  ctx.lineTo(34, H - 34);
  ctx.lineTo(34 + bLen, H - 34);
  // Bottom-right
  ctx.moveTo(W - 34 - bLen, H - 34);
  ctx.lineTo(W - 34, H - 34);
  ctx.lineTo(W - 34, H - 34 - bLen);
  ctx.stroke();

  // Top Header
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText(`GALACTIC SUPREME COURT  •  ${CASE_DATA.caseNumber}`, 74, 88);

  // Thin divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(74, 108);
  ctx.lineTo(W - 74, 108);
  ctx.stroke();

  // Rotated glowing Verdict Stamp (left center)
  ctx.save();
  ctx.translate(380, 225);
  ctx.rotate(-0.07);
  ctx.fillStyle = `${payload.ending.color}22`;
  ctx.strokeStyle = payload.ending.color;
  ctx.lineWidth = 5;
  drawRoundedRect(ctx, -305, -52, 610, 104, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = payload.ending.color;
  ctx.font = '800 42px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(payload.ending.stamp, 0, 2);
  ctx.restore();

  // Verdict Title & Quote
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#F1F5F9';
  ctx.font = '700 32px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(payload.ending.title, 74, 336);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
  wrapText(ctx, payload.ending.verdictText, 74, 376, 650, 29);

  // Right Earth Survival Score Ring
  const cx = 965;
  const cy = 258;
  const radius = 112;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  const progress = Math.max(0.02, Math.min(1, payload.survivalScore / 100));
  ctx.strokeStyle = payload.ending.color;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
  ctx.stroke();

  ctx.fillStyle = '#F8FAFC';
  ctx.textAlign = 'center';
  ctx.font = '800 64px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(`${payload.survivalScore}%`, cx, cy + 12);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 14px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText('SURVIVAL SCORE', cx, cy + 44);
  ctx.textAlign = 'left';

  // Lower summary strip (3 juror cards + best card + cross-exam)
  const stripY = 460;
  const jurors = [
    { label: 'JUPITER', score: payload.moods.jupiter, color: '#FF9F1C' },
    { label: 'PLUTO', score: payload.moods.pluto, color: '#7DD3FC' },
    { label: 'SAGITTARIUS A*', score: payload.moods.blackhole, color: '#C084FC' },
  ];

  jurors.forEach((j, idx) => {
    const px = 74 + idx * 198;
    ctx.fillStyle = 'rgba(20, 28, 52, 0.92)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, px, stripY, 182, 74, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = j.color;
    ctx.font = '600 13px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(j.label, px + 16, stripY + 28);

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '700 28px "Bricolage Grotesque", system-ui, sans-serif';
    ctx.fillText(`${j.score}%`, px + 16, stripY + 58);
  });

  // Best Evidence & Cross-Exam box
  const metaX = 674;
  ctx.fillStyle = 'rgba(20, 28, 52, 0.92)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, metaX, stripY, 452, 74, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText('BEST EVIDENCE', metaX + 20, stripY + 26);
  ctx.fillText('CROSS-EXAM', metaX + 318, stripY + 26);

  ctx.fillStyle = '#00F0FF';
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
  const bestLabel = payload.bestCard.label || 'N/A';
  ctx.fillText(
    bestLabel.length > 22 ? `${bestLabel.slice(0, 21)}…` : bestLabel,
    metaX + 20,
    stripY + 56,
  );

  ctx.fillStyle = '#FFD166';
  ctx.font = '700 24px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(`${payload.crossExamCount} / ${payload.totalCounts}`, metaX + 318, stripY + 56);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 15px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText('The Cosmos v. Planet Earth  •  Official Tribunal Transcript', 74, 574);

  return canvas.toDataURL('image/png');
}

export function downloadVerdictCertificate(payload: CertificatePayload): void {
  const dataUrl = renderVerdictCertificateDataUrl(payload);
  if (!dataUrl) return;
  const link = document.createElement('a');
  link.download = 'earth-galactic-verdict.png';
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
