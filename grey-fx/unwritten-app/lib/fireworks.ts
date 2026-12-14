import { prefersReducedMotion } from './motion.js';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  kind: 'spark' | 'rocket' | 'glitter';
  targetY?: number;
  palette?: string[];
  shape?: 'ring' | 'heart' | 'burst';
}

const PALETTES: string[][] = [
  ['#F0709B', '#F9A8C4', '#FFFFFF', '#F5C451'],
  ['#E9B94F', '#FFE29A', '#FFFFFF', '#F0709B'],
  ['#C79BF0', '#F9A8C4', '#FFE29A', '#FFFFFF']
];

/**
 * Lightweight canvas fireworks in pink + champagne gold, with heart shaped bursts.
 * Rockets rise, explode, and leave soft glittering trails.
 */
export class Fireworks {
  private ctx: CanvasRenderingContext2D;
  private parts: Particle[] = [];
  private raf = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private running = false;
  private onBoom?: () => void;

  /**
   * @param canvas - target canvas
   * @param onBoom - optional callback fired on each explosion (for sound)
   */
  constructor(private canvas: HTMLCanvasElement, onBoom?: () => void) {
    this.ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    this.onBoom = onBoom;
    this.resize();
  }

  /** Re-measures the canvas to the viewport. */
  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  /** Starts the render loop. */
  start(): void {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.tick();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  /** Stops the loop and clears the canvas. */
  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.ctx.clearRect(0, 0, this.w, this.h);
    this.parts = [];
  }

  /**
   * Launches a rocket that explodes at the target.
   * @param tx - target x
   * @param ty - target y
   * @param shape - burst shape
   */
  launch(tx: number, ty: number, shape: 'ring' | 'heart' | 'burst' = 'burst'): void {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const startX = tx + (Math.random() - 0.5) * 120;
    const startY = this.h + 10;
    const frames = 38 + Math.random() * 10;
    this.parts.push({
      x: startX,
      y: startY,
      vx: (tx - startX) / frames,
      vy: (ty - startY) / frames,
      life: 0,
      max: frames,
      size: 2.2,
      color: '#FFE9B8',
      kind: 'rocket',
      targetY: ty,
      palette,
      shape
    });
  }

  /**
   * Explodes immediately at a point (used for taps).
   * @param x - x
   * @param y - y
   * @param shape - burst shape
   */
  explode(x: number, y: number, shape: 'ring' | 'heart' | 'burst' = 'burst'): void {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    this.boom(x, y, palette, shape);
  }

  private boom(x: number, y: number, palette: string[], shape: 'ring' | 'heart' | 'burst'): void {
    this.onBoom?.();
    const small = this.w < 560;
    const n = prefersReducedMotion() ? 24 : small ? 46 : 72;
    if (shape === 'heart') {
      const k = small ? 0.22 : 0.3;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        this.parts.push({
          x,
          y,
          vx: hx * k * 0.5,
          vy: hy * k * 0.5,
          life: 0,
          max: 80 + Math.random() * 20,
          size: 2.4,
          color: palette[i % 2],
          kind: 'spark'
        });
      }
    } else {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const speed = shape === 'ring' ? 3.6 : 1.6 + Math.random() * 3.6;
        this.parts.push({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 0,
          max: 70 + Math.random() * 40,
          size: 1.8 + Math.random() * 1.6,
          color: palette[Math.floor(Math.random() * palette.length)],
          kind: 'spark'
        });
      }
    }
  }

  private tick(): void {
    const c = this.ctx;
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = 'rgba(0,0,0,0.16)';
    c.fillRect(0, 0, this.w, this.h);
    c.globalCompositeOperation = 'source-over';

    const next: Particle[] = [];
    for (const p of this.parts) {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      if (p.kind === 'rocket') {
        if (p.life >= p.max) {
          this.boom(p.x, p.y, p.palette ?? PALETTES[0], p.shape ?? 'burst');
          continue;
        }
        // glittery trail
        if (Math.random() < 0.8) {
          next.push({
            x: p.x,
            y: p.y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: Math.random() * 0.6,
            life: 0,
            max: 18,
            size: 1.4,
            color: '#FFE29A',
            kind: 'glitter'
          });
        }
        c.fillStyle = p.color;
        c.beginPath();
        c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        c.fill();
        next.push(p);
        continue;
      }
      if (p.kind === 'spark') {
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.035;
      } else {
        p.vy += 0.02;
      }
      const t = p.life / p.max;
      if (t >= 1) continue;
      const alpha = Math.pow(1 - t, 1.3);
      c.globalAlpha = alpha;
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.size * (p.kind === 'glitter' ? 1 : 1 - t * 0.4), 0, Math.PI * 2);
      c.fill();
      if (p.kind === 'spark' && t < 0.7) {
        c.globalAlpha = alpha * 0.28;
        c.beginPath();
        c.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
      next.push(p);
    }
    this.parts = next.length > 1800 ? next.slice(-1800) : next;
  }
}
