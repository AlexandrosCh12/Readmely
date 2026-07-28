import type { CriterionResult, ScoreResult } from '../types';

const W = 1200;
const H = 630;
const SCALE = W / 680;

const COLORS = {
  bg: '#0A0A0A',
  titleBar: '#161616',
  amber: '#EF9F27',
  teal: '#1D9E75',
  red: '#E24B4A',
  muted: '#6B6B66',
  soft: '#8B8B85',
  text: '#F1EFE8',
  dots: '#3A3A38',
} as const;

const SHORT_LABELS: Record<string, string> = {
  title: 'title',
  badges: 'badges',
  installation: 'install',
  usage: 'usage',
  license: 'license',
  contributing: 'contrib',
  screenshots: 'screenshots',
  structure: 'structure',
  length: 'length',
  toc: 'toc',
};

const BREAKDOWN_IDS = ['installation', 'usage', 'license', 'badges', 'screenshots'] as const;

function letterGrade(total: number): string {
  if (total >= 90) return 'A';
  if (total >= 75) return 'B';
  if (total >= 60) return 'C';
  if (total >= 40) return 'D';
  return 'F';
}

function bandColor(total: number): string {
  if (total >= 80) return COLORS.teal;
  if (total >= 50) return COLORS.amber;
  return COLORS.red;
}

function markFor(result: CriterionResult): { symbol: string; color: string } {
  if (result.earned >= result.max) return { symbol: '✓', color: COLORS.teal };
  if (result.earned > 0) return { symbol: '~', color: COLORS.amber };
  return { symbol: '✗', color: COLORS.red };
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

async function ensureFonts(): Promise<void> {
  if (!document.fonts) return;
  await Promise.all([
    document.fonts.load('500 72px Inter'),
    document.fonts.load('400 18px Inter'),
    document.fonts.load('400 15px "JetBrains Mono"'),
    document.fonts.load('500 15px "JetBrains Mono"'),
  ]);
}

function drawShareCard(
  ctx: CanvasRenderingContext2D,
  owner: string,
  repo: string,
  score: ScoreResult,
) {
  const s = SCALE;
  const radius = 14 * s;

  // Card background
  roundRect(ctx, 0, 0, W, H, radius);
  ctx.fillStyle = COLORS.bg;
  ctx.fill();

  // Clip to rounded card for subsequent draws
  ctx.save();
  roundRect(ctx, 0, 0, W, H, radius);
  ctx.clip();

  // Amber left stripe
  ctx.fillStyle = COLORS.amber;
  ctx.fillRect(0, 0, 4 * s, H);

  // Title bar
  const titleH = 40 * s;
  ctx.fillStyle = COLORS.titleBar;
  ctx.fillRect(0, 0, W, titleH);

  // Window dots
  const dotY = titleH / 2;
  const dotR = 4 * s;
  const dotStart = 18 * s;
  const dotGap = 14 * s;
  ctx.fillStyle = COLORS.dots;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(dotStart + i * dotGap, dotY, dotR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Filename label
  const fileLabel = `${owner}-${repo}/README.md`;
  ctx.font = `400 ${13 * s}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = COLORS.muted;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fileLabel, W / 2, dotY);

  // Content padding (left of stripe)
  const contentX = 28 * s;
  let y = titleH + 36 * s;

  // Prompt line
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `400 ${15 * s}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = COLORS.muted;
  ctx.fillText('$ ', contentX, y);
  const dollarW = ctx.measureText('$ ').width;
  ctx.fillStyle = COLORS.amber;
  ctx.fillText(`readmely grade ${owner}/${repo}`, contentX + dollarW, y);

  y += 72 * s;

  // Big score
  const total = score.total;
  const scoreColor = bandColor(total);
  ctx.font = `500 ${72 * s}px Inter, sans-serif`;
  ctx.fillStyle = scoreColor;
  const scoreStr = String(total);
  ctx.fillText(scoreStr, contentX, y);
  const scoreW = ctx.measureText(scoreStr).width;

  ctx.font = `500 ${28 * s}px Inter, sans-serif`;
  ctx.fillStyle = COLORS.muted;
  ctx.fillText('/100', contentX + scoreW + 6 * s, y);

  y += 36 * s;

  // Grade line
  ctx.font = `400 ${18 * s}px Inter, sans-serif`;
  ctx.fillStyle = COLORS.text;
  ctx.fillText(`Grade: ${letterGrade(total)}`, contentX, y);

  y += 40 * s;

  // Breakdown line
  const byId = new Map(score.results.map((r) => [r.id, r]));
  ctx.font = `400 ${15 * s}px "JetBrains Mono", ui-monospace, monospace`;
  let x = contentX;
  for (const id of BREAKDOWN_IDS) {
    const result = byId.get(id);
    if (!result) continue;
    const label = SHORT_LABELS[id] ?? id;
    const { symbol, color } = markFor(result);

    ctx.fillStyle = COLORS.soft;
    ctx.fillText(label, x, y);
    x += ctx.measureText(label).width + 6 * s;

    ctx.fillStyle = color;
    ctx.fillText(symbol, x, y);
    x += ctx.measureText(symbol).width + 22 * s;
  }

  // Footer
  ctx.font = `400 ${13 * s}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = COLORS.muted;
  ctx.fillText(`${owner}/${repo} · readmely.dev`, contentX, H - 28 * s);

  ctx.restore();
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export share card'));
    }, 'image/png');
  });
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function copyBlob(blob: Blob): Promise<boolean> {
  try {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') return false;
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

export type ShareCardResult = {
  downloaded: boolean;
  copied: boolean;
};

export async function shareCard(opts: {
  owner: string;
  repo: string;
  score: ScoreResult;
}): Promise<ShareCardResult> {
  const { owner, repo, score } = opts;
  await ensureFonts();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');

  drawShareCard(ctx, owner, repo, score);
  const blob = await canvasToBlob(canvas);

  const filename = `readmely-${owner}-${repo}.png`;
  downloadBlob(blob, filename);
  const copied = await copyBlob(blob);

  return { downloaded: true, copied };
}
