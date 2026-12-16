import React from 'react';
import {INK, SW, BG, RED} from './lib';

export type Pose = {
  la: [number, number];
  ra: [number, number];
  ll: [number, number];
  rl: [number, number];
  tilt?: number;
};

export type Mood = 'happy' | 'sad' | 'neutral' | 'shock' | 'angry' | 'chew' | 'grin';

export const POSES: Record<string, Pose> = {
  idle: {la: [-22, -12], ra: [22, 12], ll: [-12, -6], rl: [12, 6]},
  sad: {la: [-6, -2], ra: [6, 2], ll: [-8, -4], rl: [8, 4], tilt: 8},
  headHold: {la: [-135, 166], ra: [135, -166], ll: [-14, -8], rl: [14, 8]},
  pointUp: {la: [-22, -12], ra: [140, 168], ll: [-12, -6], rl: [12, 6]},
  pointRight: {la: [-22, -12], ra: [92, 88], ll: [-12, -6], rl: [12, 6]},
  pointDown: {la: [-22, -12], ra: [70, 40], ll: [-12, -6], rl: [12, 6]},
  thumbsUp: {la: [-22, -12], ra: [55, 172], ll: [-12, -6], rl: [12, 6]},
  cheer: {la: [-150, -170], ra: [150, 170], ll: [-26, -14], rl: [26, 14]},
  holdPan: {la: [-22, -12], ra: [35, 95], ll: [-12, -6], rl: [12, 6]},
  eat: {la: [-30, -60], ra: [30, -169], ll: [-12, -6], rl: [12, 6]},
  reach: {la: [-22, -12], ra: [80, 70], ll: [-14, -6], rl: [18, 10]},
  pushCart: {la: [45, 65], ra: [50, 70], ll: [-12, -6], rl: [12, 6]},
  run: {la: [60, 150], ra: [-40, 60], ll: [0, 0], rl: [0, 0]},
  stir: {la: [-22, -12], ra: [40, 100], ll: [-12, -6], rl: [12, 6]},
  wave: {la: [-22, -12], ra: [140, -170], ll: [-12, -6], rl: [12, 6]},
  shrug: {la: [-60, -150], ra: [60, 150], ll: [-12, -6], rl: [12, 6]},
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpA = (a: [number, number], b: [number, number], t: number): [number, number] => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
];
export const mix = (a: Pose, b: Pose, t: number): Pose => ({
  la: lerpA(a.la, b.la, t),
  ra: lerpA(a.ra, b.ra, t),
  ll: lerpA(a.ll, b.ll, t),
  rl: lerpA(a.rl, b.rl, t),
  tilt: lerp(a.tilt ?? 0, b.tilt ?? 0, t),
});

const v = (deg: number, len: number) => {
  const r = (deg * Math.PI) / 180;
  return [Math.sin(r) * len, Math.cos(r) * len];
};

const limb = (ox: number, oy: number, a: [number, number], l1: number, l2: number) => {
  const [x1, y1] = v(a[0], l1);
  const ex = ox + x1, ey = oy + y1;
  const [x2, y2] = v(a[1], l2);
  return {d: `M${ox} ${oy} L${ex} ${ey} L${ex + x2} ${ey + y2}`, hand: [ex + x2, ey + y2]};
};

/** Ana: stickman com rabo de cavalo. Origem = quadril. */
export const Ana: React.FC<{
  frame: number;
  x: number;
  y: number;
  s?: number;
  pose: Pose;
  mood?: Mood;
  face?: 1 | -1; // para onde olha: 1 = direita
  jump?: number;
  thumb?: boolean;
  walk?: boolean;
  walkSpeed?: number;
  friend?: boolean;
}> = ({frame, x, y, s = 1.6, pose, mood = 'neutral', face = 1, jump = 0, thumb = false, walk = false, walkSpeed = 4, friend = false}) => {
  const breath = Math.sin(frame / 11);
  const bob = breath * 4;
  const sway = Math.sin(frame / 23) * 2.5;
  let p = pose;
  if (walk) {
    const w = Math.sin(frame / walkSpeed) * 28;
    p = {...pose, ll: [-w, -w - 10], rl: [w, w - 10]};
  }
  const legL = 100;
  const hipY = 0;
  const neckY = -175 + breath * 2.5;
  const shY = neckY + 22;
  const headY = neckY - 62;
  const tilt = (p.tilt ?? 0) + sway;
  const L = limb(0, shY, p.la, 82, 78);
  const R = limb(0, shY, p.ra, 82, 78);
  const LL = limb(0, hipY, p.ll, legL, legL);
  const RL = limb(0, hipY, p.rl, legL, legL);
  const blink = frame % 95 > 90;
  const tail = Math.sin(frame / 7) * 10;
  const ex = face * 12;

  let mouth: React.ReactNode;
  const my = headY + 22;
  switch (mood) {
    case 'happy':
      mouth = <path d={`M${ex - 18} ${my - 6} Q${ex} ${my + 16} ${ex + 18} ${my - 6}`} />;
      break;
    case 'grin':
      mouth = <path d={`M${ex - 22} ${my - 8} Q${ex} ${my + 24} ${ex + 22} ${my - 8} Z`} fill={INK} />;
      break;
    case 'sad':
    case 'angry':
      mouth = <path d={`M${ex - 16} ${my + 8} Q${ex} ${my - 8} ${ex + 16} ${my + 8}`} />;
      break;
    case 'shock':
      mouth = <ellipse cx={ex} cy={my + 2} rx={9} ry={12} />;
      break;
    case 'chew': {
      const o = Math.abs(Math.sin(frame / 3)) * 8 + 2;
      mouth = <ellipse cx={ex} cy={my + 2} rx={11} ry={o} fill={INK} />;
      break;
    }
    default:
      mouth = <path d={`M${ex - 12} ${my} L${ex + 12} ${my}`} />;
  }
  const brows =
    mood === 'sad' || mood === 'angry' ? (
      <g stroke={mood === 'angry' ? RED : INK}>
        <path d={`M${ex - 30} ${headY - 24} L${ex - 10} ${headY - (mood === 'sad' ? 32 : 18)}`} />
        <path d={`M${ex + 30} ${headY - 24} L${ex + 10} ${headY - (mood === 'sad' ? 32 : 18)}`} />
      </g>
    ) : mood === 'shock' ? (
      <g>
        <path d={`M${ex - 30} ${headY - 34} Q${ex - 20} ${headY - 42} ${ex - 10} ${headY - 34}`} />
        <path d={`M${ex + 10} ${headY - 34} Q${ex + 20} ${headY - 42} ${ex + 30} ${headY - 34}`} />
      </g>
    ) : null;

  const hx = R.hand[0], hy = R.hand[1];

  return (
    <g transform={`translate(${x} ${y - 198 * s - jump + bob * s}) scale(${s})`}>
      <g fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" strokeLinejoin="round">
        {/* pernas */}
        <path d={LL.d} />
        <path d={RL.d} />
        {/* tronco */}
        <path d={`M0 ${hipY} L0 ${neckY}`} />
        {/* braços */}
        <path d={L.d} />
        <path d={R.d} />
        {thumb && <path d={`M${hx} ${hy} L${hx} ${hy - 22}`} />}
        {/* cabeça */}
        <g transform={`rotate(${tilt} 0 ${neckY})`}>
          {/* rabo de cavalo (atrás da cabeça) */}
          {!friend && <g transform={`translate(${-face * 44} ${headY - 34}) rotate(${-face * (25 + tail)})`}>
            <path
              d={`M0 0 C ${-face * 40} 10, ${-face * 58} 60, ${-face * 30} 110 C ${-face * 20} 70, ${-face * 4} 40, 0 0 Z`}
              fill={INK}
            />
            <circle cx={-face * 4} cy={6} r={9} fill={BG} />
          </g>}
          <circle cx={0} cy={headY} r={56} fill={BG} />
          {/* franja / cabelo */}
          {friend ? (
            <path d={`M-58 ${headY - 6} L-62 ${headY - 40} L-40 ${headY - 52} L-30 ${headY - 76} L-6 ${headY - 62} L10 ${headY - 82} L26 ${headY - 62} L50 ${headY - 70} L48 ${headY - 44} L62 ${headY - 24} L58 ${headY - 6} Q0 ${headY - 40} -58 ${headY - 6} Z`} fill={INK} />
          ) : (
          <path
            d={`M-56 ${headY - 4} A56 56 0 0 1 56 ${headY - 4} Q ${face * 10} ${headY - 34} ${-face * 30} ${headY - 18} Q -40 ${headY - 12} -56 ${headY - 4} Z`}
            fill={INK}
          />)}
          {/* olhos */}
          {blink ? (
            <g>
              <path d={`M${ex - 26} ${headY - 4} L${ex - 12} ${headY - 4}`} />
              <path d={`M${ex + 12} ${headY - 4} L${ex + 26} ${headY - 4}`} />
            </g>
          ) : mood === 'happy' || mood === 'grin' ? (
            <g>
              <path d={`M${ex - 28} ${headY} Q${ex - 19} ${headY - 14} ${ex - 10} ${headY}`} />
              <path d={`M${ex + 10} ${headY} Q${ex + 19} ${headY - 14} ${ex + 28} ${headY}`} />
            </g>
          ) : (
            <g fill={INK} stroke="none">
              <circle cx={ex - 19} cy={headY - 4} r={7} />
              <circle cx={ex + 19} cy={headY - 4} r={7} />
            </g>
          )}
          {brows}
          {mouth}
        </g>
      </g>
    </g>
  );
};
