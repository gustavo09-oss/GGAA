import React from 'react';
import {interpolate, Easing} from 'remotion';

export const BG = '#FAF7F2';
export const INK = '#1A1A1A';
export const GREEN = '#2EAF6F';
export const RED = '#E5533D';
export const YELLOW = '#FFD23F';
export const SW = 8;
export const FONT = 'InterDisplay, Inter, sans-serif';

export const sec = (s: number) => Math.round(s * 30);

/** "pop": escala 0 -> 1.1 -> 1 a partir do frame `start` (frames). */
export const pop = (frame: number, start: number, len = 12) =>
  interpolate(frame, [start, start + len * 0.6, start + len], [0, 1.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (frame: number, a: number, b: number) =>
  Easing.inOut(Easing.cubic)(clamp01((frame - a) / (b - a)));

/** Grupo SVG com pop em torno do próprio centro (cx, cy). */
export const Pop: React.FC<{
  frame: number;
  at: number;
  x: number;
  y: number;
  s?: number;
  bob?: number;
  rot?: number;
  children: React.ReactNode;
}> = ({frame, at, x, y, s = 1, bob = 6, rot = 0, children}) => {
  const k = pop(frame, at);
  if (k <= 0) return null;
  const dy = Math.sin((frame + x) / 14) * bob;
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot + Math.sin((frame + y) / 22) * 2}) scale(${k * s})`}>
      {children}
    </g>
  );
};

export const stroke = {
  fill: 'none',
  stroke: INK,
  strokeWidth: SW,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const Txt: React.FC<{
  x?: number;
  y?: number;
  size: number;
  fill?: string;
  weight?: number;
  children: React.ReactNode;
  anchor?: 'start' | 'middle' | 'end';
}> = ({x = 0, y = 0, size, fill = INK, weight = 900, children, anchor = 'middle'}) => (
  <text
    x={x}
    y={y}
    fontFamily={FONT}
    fontWeight={weight}
    fontSize={size}
    fill={fill}
    textAnchor={anchor}
    dominantBaseline="central"
  >
    {children}
  </text>
);
