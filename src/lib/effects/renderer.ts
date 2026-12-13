/** Canvas drawing: a sakura petal and a snowflake. */

import type { Particle } from "./particles";

/** Draw a single petal: two quadratic curves meeting at a pointed tip. */
export function drawPetal(ctx: CanvasRenderingContext2D, p: Particle): void {
  const s = p.size;
  // Sample the petal outline, rotate/translate each point in JS, and draw
  // with absolute coordinates — no canvas transform, so the shape renders
  // identically in every 2d implementation.
  const cos = Math.cos(p.rotation);
  const sin = Math.sin(p.rotation);
  const at = (lx: number, ly: number): [number, number] => [
    p.x + lx * cos - ly * sin,
    p.y + lx * sin + ly * cos,
  ];
  const pts: [number, number][] = [];
  const trace = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number) => {
    const STEPS = 8;
    for (let i = 1; i <= STEPS; i++) {
      const t = i / STEPS;
      const u = 1 - t;
      pts.push(at(u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1));
    }
  };
  pts.push(at(0, -s));
  trace(0, -s, s * 0.9, -s * 0.25, 0, s);
  trace(0, s, -s * 0.9, -s * 0.25, 0, -s);
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Draw a soft round snowflake. */
export function drawFlake(ctx: CanvasRenderingContext2D, p: Particle): void {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
