import React from 'react';
import {INK, GREEN, RED, YELLOW, BG, Txt, clamp01} from './lib';
import {Plate} from './Scenes';

/* traço sem preenchimento (evita o bug de ordem do fill) */
export const ln = {fill: 'none', stroke: INK, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
export const ol = (w = 8) => ({stroke: INK, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

const TILE = '#E8E1D5';
const ORANGE = '#F29B38';
const BROWN = '#B9783F';
const SKY = '#E6F0F5';
const LEAF = '#BFE3CC';
export const FLOOR = 1350;

/* ===================== FUNDOS ===================== */

const Floor: React.FC<{c?: string}> = ({c = '#F0EADF'}) => (
  <g>
    <rect x={-150} y={FLOOR} width={1400} height={1000} fill={c} />
    <path d={`M-150 ${FLOOR} L1250 ${FLOOR}`} {...ln} />
    {[-100, 100, 300, 500, 700, 900, 1100].map((x) => (
      <path key={x} d={`M540 ${FLOOR} L${x + (x - 540) * 1.2} ${FLOOR + 600}`} stroke={TILE} strokeWidth={4} />
    ))}
  </g>
);

const Tiles: React.FC<{y0: number; y1: number}> = ({y0, y1}) => (
  <g stroke={TILE} strokeWidth={4}>
    {Array.from({length: Math.ceil((y1 - y0) / 90) + 1}).map((_, i) => (
      <path key={'h' + i} d={`M-150 ${y0 + i * 90} L1250 ${y0 + i * 90}`} />
    ))}
    {Array.from({length: 16}).map((_, i) => (
      <path key={'v' + i} d={`M${-150 + i * 90} ${y0} L${-150 + i * 90} ${y1}`} />
    ))}
  </g>
);

export const Bathroom: React.FC<{f: number}> = ({f}) => (
  <g>
    <Tiles y0={300} y1={FLOOR} />
    {/* espelho */}
    <rect x={640} y={330} width={300} height={420} rx={150} fill={SKY} {...ol(8)} />
    <path d={`M${700 + (f % 90) * 2} 420 L${740 + (f % 90) * 2} 380 M${700 + (f % 90) * 2} 480 L${790 + (f % 90) * 2} 390`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    {/* pia */}
    <path d="M660 860 L920 860 Q920 960 790 960 Q660 960 660 860 Z" fill="#fff" {...ol()} />
    <path d="M760 960 L760 1350 M820 960 L820 1350" {...ln} />
    <path d="M790 860 L790 820 L830 820" {...ln} />
    {/* planta */}
    <path d="M60 1350 L80 1220 L180 1220 L200 1350 Z" fill={ORANGE} {...ol()} />
    {[-30, 0, 30].map((a, i) => (
      <path key={i} transform={`rotate(${a + Math.sin(f / 18 + i) * 4} 130 1220)`} d="M130 1220 Q100 1120 130 1040 Q160 1120 130 1220 Z" fill={LEAF} {...ol(6)} />
    ))}
    {/* toalha */}
    <path d="M90 520 L250 520" {...ln} />
    <path d={`M110 520 L110 760 Q170 ${770 + Math.sin(f / 10) * 6} 230 760 L230 520`} fill="#F7D9CF" {...ol(6)} />
    <Floor />
  </g>
);

export const Kitchen: React.FC<{f: number; night?: boolean; stove?: boolean}> = ({f, night, stove}) => (
  <g>
    <Tiles y0={640} y1={1060} />
    {/* armários */}
    {[-60, 230].map((x) => (
      <g key={x}>
        <rect x={x} y={170} width={270} height={380} rx={14} fill="#fff" {...ol(7)} />
        <path d={`M${x + 135} 170 L${x + 135} 550`} {...ln} strokeWidth={6} />
        <circle cx={x + 115} cy={470} r={8} fill={INK} />
        <circle cx={x + 155} cy={470} r={8} fill={INK} />
      </g>
    ))}
    {/* janela */}
    <rect x={640} y={190} width={380} height={360} rx={16} fill={night ? '#2B3445' : SKY} {...ol(8)} />
    <path d="M830 190 L830 550 M640 370 L1020 370" {...ln} strokeWidth={7} />
    {night ? (
      [[690, 240], [770, 300], [920, 250], [980, 420], [700, 470], [880, 500]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4 + Math.abs(Math.sin(f / 7 + i)) * 4} fill={YELLOW} />
      ))
    ) : (
      <g>
        <circle cx={950} cy={260} r={40} fill={YELLOW} {...ol(6)} />
        <path d={`M${660 + ((f * 1.2) % 400)} 300 q20 -30 50 -10 q30 -20 50 10 z`} fill="#fff" {...ol(5)} />
      </g>
    )}
    {/* cortinas */}
    <path d={`M620 170 L720 170 Q${690 + Math.sin(f / 15) * 8} 360 700 570 L620 570 Z`} fill={night ? '#C9B8A6' : '#F7D9CF'} {...ol(6)} />
    <path d={`M1040 170 L940 170 Q${970 + Math.sin(f / 15) * 8} 360 960 570 L1040 570 Z`} fill={night ? '#C9B8A6' : '#F7D9CF'} {...ol(6)} />
    {/* bancada */}
    <rect x={-150} y={1060} width={1400} height={290} fill="#fff" {...ol(8)} />
    <rect x={-150} y={1040} width={1400} height={30} fill="#D9CFC0" {...ol(7)} />
    {[150, 450, 750].map((x) => (
      <g key={x}>
        <path d={`M${x} 1070 L${x} 1350`} {...ln} strokeWidth={6} />
        <path d={`M${x - 70} 1120 L${x - 30} 1120`} {...ln} strokeWidth={6} />
      </g>
    ))}
    {stove && (
      <g>
        <rect x={600} y={1020} width={260} height={26} rx={8} fill="#555" {...ol(6)} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${690 + i * 40} 1018 q-12 -20 0 -${28 + Math.abs(Math.sin(f / 3 + i)) * 14} q12 20 0 ${28}`} fill={ORANGE} stroke={RED} strokeWidth={4} />
        ))}
      </g>
    )}
    {/* fruteira */}
    {!night && (
      <g transform="translate(120 1000)">
        <path d="M-90 0 L90 0 Q80 40 0 40 Q-80 40 -90 0 Z" fill="#fff" {...ol(6)} />
        <circle cx={-40} cy={-20} r={30} fill={RED} {...ol(5)} />
        <circle cx={10} cy={-26} r={30} fill={ORANGE} {...ol(5)} />
        <circle cx={55} cy={-18} r={26} fill={GREEN} {...ol(5)} />
      </g>
    )}
    <Floor />
    {night && <rect x={-200} y={-200} width={1500} height={2600} fill="#1E2636" opacity={0.28} />}
  </g>
);

const PRODUCTS = ['#F7D9CF', '#CFE5F7', '#FFF0B3', '#D8EFD9', '#F2C4B8', '#E2D6F5'];
export const Market: React.FC<{f: number; scroll: number}> = ({f, scroll}) => (
  <g>
    <rect x={-150} y={-100} width={1400} height={2400} fill="#F3EEE4" />
    {/* placa */}
    <g transform={`translate(800 130) rotate(${Math.sin(f / 20) * 2})`}>
      <path d="M-120 -120 L-120 -40 M120 -120 L120 -40" {...ln} strokeWidth={5} />
      <rect x={-230} y={-50} width={460} height={100} rx={20} fill={GREEN} {...ol(7)} />
      <Txt size={52} fill="#fff">MERCADO</Txt>
    </g>
    {[420, 740, 1060].map((sy, row) => (
      <g key={sy}>
        <g transform={`translate(${-((scroll * (1 + row * 0.0)) % 240)} 0)`}>
          {Array.from({length: 8}).map((_, i) => {
            const x = -150 + i * 240;
            const c = PRODUCTS[(i + row * 2) % PRODUCTS.length];
            const kind = (i + row) % 3;
            return (
              <g key={i} transform={`translate(${x} ${sy})`}>
                {kind === 0 && <>
                  <rect x={20} y={-150} width={80} height={150} rx={8} fill={c} {...ol(6)} />
                  <rect x={110} y={-120} width={80} height={120} rx={8} fill={PRODUCTS[(i + 3) % 6]} {...ol(6)} />
                </>}
                {kind === 1 && <>
                  <path d="M40 0 L40 -100 Q40 -130 60 -130 L60 -160 L80 -160 L80 -130 Q100 -130 100 -100 L100 0 Z" fill={c} {...ol(6)} />
                  <path d="M130 0 L130 -100 Q130 -130 150 -130 L150 -160 L170 -160 L170 -130 Q190 -130 190 -100 L190 0 Z" fill={PRODUCTS[(i + 1) % 6]} {...ol(6)} />
                </>}
                {kind === 2 && <>
                  <rect x={20} y={-80} width={180} height={80} rx={6} fill="#E8D3B0" {...ol(6)} />
                  {[50, 95, 140, 175].map((cx, k) => (
                    <circle key={k} cx={cx} cy={-95} r={24} fill={[RED, ORANGE, GREEN, YELLOW][(k + i) % 4]} {...ol(5)} />
                  ))}
                </>}
                <rect x={70} y={10} width={80} height={36} rx={6} fill={YELLOW} {...ol(4)} />
              </g>
            );
          })}
        </g>
        <rect x={-150} y={sy} width={1400} height={24} fill="#D9CFC0" {...ol(7)} />
      </g>
    ))}
    <Floor c="#ECE5D8" />
  </g>
);

export const Park: React.FC<{f: number; scroll?: number}> = ({f, scroll = 0}) => (
  <g>
    <rect x={-150} y={-100} width={1400} height={2400} fill="#EEF5F7" />
    <g transform={`translate(880 260) rotate(${f})`}>
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M0 -110 L0 -150" {...ln} stroke={ORANGE} strokeWidth={10} />
      ))}
    </g>
    <circle cx={880} cy={260} r={85} fill={YELLOW} {...ol(8)} />
    {[[100, 200, 0.6], [420, 330, 0.4]].map(([x, y, sp], i) => (
      <path key={i} transform={`translate(${((x + f * sp) % 1300) - 150} ${y})`} d="M0 0 q20 -50 70 -30 q30 -40 80 0 q50 0 40 40 L0 40 q-30 -20 0 -40 z" fill="#fff" {...ol(6)} />
    ))}
    <path d="M-150 1000 Q200 840 540 960 Q850 1060 1250 900 L1250 1400 L-150 1400 Z" fill="#DCEFE3" {...ol(8)} />
    {[0, 1, 2, 3, 4].map((i) => {
      const x = ((i * 360 - scroll) % 1800 + 1800) % 1800 - 250;
      return (
        <g key={i} transform={`translate(${x} ${1000})`}>
          <path d="M0 0 L0 -160" {...ln} stroke={BROWN} strokeWidth={22} />
          <circle cx={0} cy={-240} r={110} fill={LEAF} {...ol(8)} />
          <circle cx={-40} cy={-260} r={14} fill={RED} />
          <circle cx={45} cy={-220} r={14} fill={RED} />
        </g>
      );
    })}
    <rect x={-150} y={FLOOR - 250} width={1400} height={1300} fill="#E4F2E8" />
    <path d={`M-150 ${FLOOR - 250} L1250 ${FLOOR - 250}`} stroke="#BFDCC8" strokeWidth={6} />
    {Array.from({length: 14}).map((_, i) => {
      const x = ((i * 110 - scroll * 1.4) % 1540 + 1540) % 1540 - 200;
      return <path key={i} d={`M${x} ${FLOOR} l10 -26 l10 26 l10 -20`} {...ln} stroke="#7FBF98" strokeWidth={5} />;
    })}
    <path d={`M-150 ${FLOOR} L1250 ${FLOOR}`} {...ln} />
  </g>
);

export const Rays: React.FC<{f: number; c?: string; cx?: number; cy?: number}> = ({f, c = '#F1EADC', cx = 540, cy = 700}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${f * 0.6})`}>
    {Array.from({length: 14}).map((_, i) => (
      <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 0 L-90 -1800 L90 -1800 Z" fill={c} />
    ))}
  </g>
);

/* ===================== COMIDAS ===================== */

export const Apple: React.FC = () => (
  <g><circle r={34} fill={RED} {...ol(6)} /><path d="M0 -34 L4 -52" {...ln} strokeWidth={6} /><path d="M4 -46 Q24 -60 30 -42 Q14 -36 4 -46 Z" fill={GREEN} {...ol(4)} /></g>
);
export const Carrot: React.FC = () => (
  <g><path d="M-14 -40 L14 -40 L0 50 Z" fill={ORANGE} {...ol(6)} /><path d="M0 -40 L-14 -64 M0 -40 L0 -68 M0 -40 L14 -64" {...ln} stroke={GREEN} strokeWidth={7} /></g>
);
export const Broccoli: React.FC = () => (
  <g>
    <path d="M-10 10 L-14 50 L14 50 L10 10 Z" fill="#9BD3A8" {...ol(6)} />
    {[[-26, -6], [0, -24], [26, -6], [0, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill={GREEN} {...ol(5)} />)}
  </g>
);
export const Egg: React.FC = () => <ellipse rx={28} ry={36} fill="#fff" {...ol(6)} />;
export const Tomato: React.FC = () => (
  <g><circle r={32} fill={RED} {...ol(6)} /><path d="M-14 -30 L0 -22 L14 -30 M0 -22 L0 -40" {...ln} stroke={GREEN} strokeWidth={6} /></g>
);
export const Coffee: React.FC<{f: number}> = ({f}) => (
  <g>
    <path d="M-36 -30 L36 -30 L30 30 L-30 30 Z" fill="#fff" {...ol(6)} />
    <path d="M36 -16 Q60 -16 56 6 Q52 20 32 18" {...ln} strokeWidth={6} />
    {[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -44 q8 -${10 + (f % 20)} 0 -24`} {...ln} strokeWidth={5} stroke="#9A9A9A" />)}
  </g>
);
export const Omelette: React.FC = () => (
  <g>
    <ellipse rx={90} ry={44} fill="#fff" {...ol(6)} />
    <path d="M-60 0 Q-50 -36 0 -30 Q56 -26 60 4 Q20 26 -60 0 Z" fill={YELLOW} {...ol(5)} />
    <circle cx={-20} cy={-10} r={8} fill={GREEN} /><circle cx={16} cy={-4} r={8} fill={RED} />
  </g>
);
export const MealPlate: React.FC = () => (
  <g>
    <ellipse rx={100} ry={52} fill="#fff" {...ol(6)} />
    <ellipse cx={-36} cy={-4} rx={34} ry={20} fill="#FFF8E6" {...ol(4)} />
    <path d="M10 -20 Q46 -30 56 -4 Q46 14 16 8 Z" fill={BROWN} {...ol(4)} />
    <circle cx={-6} cy={20} r={14} fill={GREEN} {...ol(4)} /><circle cx={22} cy={24} r={12} fill={RED} {...ol(4)} />
  </g>
);
export const FruitBowl: React.FC = () => (
  <g>
    <path d="M-80 -10 L80 -10 Q74 44 0 44 Q-74 44 -80 -10 Z" fill="#fff" {...ol(6)} />
    <circle cx={-36} cy={-24} r={22} fill={RED} {...ol(4)} /><circle cx={0} cy={-30} r={22} fill={ORANGE} {...ol(4)} /><circle cx={36} cy={-22} r={22} fill={GREEN} {...ol(4)} />
  </g>
);
export const Salad: React.FC = () => (
  <g>
    <path d="M-80 -10 L80 -10 Q74 44 0 44 Q-74 44 -80 -10 Z" fill="#fff" {...ol(6)} />
    {[-50, -20, 10, 40].map((x, i) => <path key={i} d={`M${x} -10 q15 -40 30 0`} fill={i % 2 ? GREEN : LEAF} {...ol(4)} />)}
    <circle cx={-10} cy={-26} r={10} fill={RED} />
  </g>
);

/* ===================== EFEITOS ===================== */

export const Stamp: React.FC<{f: number; at: number; text: string; c?: string; size?: number; rot?: number}> = ({f, at, text, c = GREEN, size = 80, rot = -6}) => {
  const t = f - at;
  if (t < 0) return null;
  const k = t < 6 ? 2.4 - (t / 6) * 1.4 : 1 + Math.max(0, 0.06 - (t - 6) * 0.01);
  const w = text.length * size * 0.62 + 80;
  return (
    <g transform={`rotate(${rot}) scale(${k})`} opacity={clamp01(t / 3)}>
      <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={24} fill={c} {...ol(8)} />
      <Txt size={size} fill="#fff">{text}</Txt>
    </g>
  );
};

export const Confetti: React.FC<{f: number; at: number; n?: number; x?: number; y?: number}> = ({f, at, n = 46, x = 540, y = 500}) => {
  const t = (f - at) / 30;
  if (t < 0 || t > 3) return null;
  const cols = [GREEN, YELLOW, RED, '#4A90E2', ORANGE];
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const r1 = Math.sin(i * 12.9898) * 43758.5453; const a = r1 - Math.floor(r1);
        const r2 = Math.sin(i * 78.233) * 12345.678; const b = r2 - Math.floor(r2);
        const ang = -Math.PI / 2 + (a - 0.5) * 2.4;
        const sp = 700 + b * 900;
        const px = x + Math.cos(ang) * sp * t;
        const py = y + Math.sin(ang) * sp * t + 1300 * t * t;
        return <rect key={i} x={px} y={py} width={18} height={30} rx={4} fill={cols[i % 5]} transform={`rotate(${(a * 720 + f * 12 * (b + 0.3)) % 360} ${px + 9} ${py + 15})`} />;
      })}
    </g>
  );
};

export const SpeedLines: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const o = ((f * 3 + i * 20) % 60) / 60;
      return <path key={i} d={`M${x - 40 - o * 80} ${y + i * 50} L${x - 140 - o * 80} ${y + i * 50}`} {...ln} strokeWidth={6} opacity={1 - o} />;
    })}
  </g>
);

export const Scribble: React.FC<{f: number}> = ({f}) => (
  <g transform={`rotate(${f * 9})`}>
    <path d="M0 0 C 30 -40, 60 20, 20 40 C -30 60, -50 -20, 0 -40 C 50 -60, 70 30, 30 60 C -10 80, -70 30, -50 -10" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const Bubble: React.FC<{text: string; w?: number; tail?: 'left' | 'right'; c?: string; tc?: string}> = ({text, w = 360, tail = 'left', c = '#fff', tc = INK}) => (
  <g>
    <rect x={-w / 2} y={-60} width={w} height={120} rx={40} fill={c} {...ol(7)} />
    <path d={tail === 'left' ? `M${-w / 4} 56 L${-w / 4 - 30} 110 L${-w / 4 + 30} 56` : `M${w / 4} 56 L${w / 4 + 30} 110 L${w / 4 - 30} 56`} fill={c} {...ol(7)} />
    <rect x={-w / 2 + 8} y={44} width={w - 16} height={14} fill={c} />
    <Txt size={44} fill={tc}>{text}</Txt>
  </g>
);

/* ===================== CELULAR (demo do app) ===================== */

export const Hand: React.FC = () => (
  <path d="M0 0 L0 -70 Q0 -84 14 -84 Q28 -84 28 -70 L28 -24 L60 -18 Q76 -14 74 4 L66 60 L10 60 L-28 14 Q-36 2 -24 -6 Q-12 -12 0 0 Z" fill="#fff" {...ol(7)} />
);

const ScreenCover: React.FC<{f: number}> = () => (
  <g>
    <rect x={-166} y={-300} width={332} height={600} fill={GREEN} />
    <Txt y={-200} size={56} fill="#fff">PLANO</Txt>
    <Txt y={-142} size={56} fill="#fff">PRATO</Txt>
    <Txt y={-84} size={56} fill={YELLOW}>LEVE</Txt>
    <g transform="translate(0 60)"><Plate r={88} /></g>
    <Txt y={196} size={24} fill="#fff" weight={800}>cardápio • receitas • lista</Txt>
    <rect x={-120} y={228} width={240} height={44} rx={22} fill="#fff" />
    <Txt y={250} size={24} fill={GREEN}>GUIA DIGITAL</Txt>
  </g>
);

const Header: React.FC<{t: string}> = ({t}) => (
  <g><rect x={-166} y={-300} width={332} height={86} fill={GREEN} /><Txt y={-252} size={30} fill="#fff">{t}</Txt></g>
);

const ScreenMenu: React.FC<{f: number}> = () => (
  <g>
    <rect x={-166} y={-300} width={332} height={600} fill="#fff" />
    <Header t="SEMANA 1" />
    {['SEG', 'TER', 'QUA', 'QUI', 'SEX'].map((d, i) => (
      <g key={d} transform={`translate(0 ${-170 + i * 100})`}>
        <rect x={-146} y={-40} width={292} height={84} rx={16} fill={i === 0 ? '#E3F4EA' : BG} {...ol(4)} />
        <Txt x={-110} size={24}>{d}</Txt>
        <g transform="translate(-20 0) scale(0.32)"><FruitBowl /></g>
        <g transform="translate(40 0) scale(0.32)"><MealPlate /></g>
        <g transform="translate(104 0) scale(0.3)"><Omelette /></g>
      </g>
    ))}
  </g>
);

const ScreenRecipe: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-166} y={-300} width={332} height={600} fill="#fff" />
    <rect x={-166} y={-300} width={332} height={250} fill="#FFF3D6" />
    <g transform={`translate(0 ${-170}) scale(1.4) rotate(${Math.sin(f / 15) * 3})`}><Omelette /></g>
    <Txt y={-10} size={30}>Omelete de legumes</Txt>
    <rect x={-80} y={24} width={160} height={40} rx={20} fill={GREEN} />
    <Txt y={44} size={24} fill="#fff">12 min</Txt>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <circle cx={-130} cy={100 + i * 44} r={8} fill={GREEN} />
        <rect x={-110} y={92 + i * 44} width={[200, 160, 220, 140][i]} height={16} rx={8} fill="#E5E0D8" />
      </g>
    ))}
  </g>
);

const ScreenList: React.FC<{f: number}> = () => (
  <g>
    <rect x={-166} y={-300} width={332} height={600} fill="#fff" />
    <Header t="LISTA DE COMPRAS" />
    {['Ovos', 'Tomate', 'Brócolis', 'Frango', 'Frutas', 'Arroz'].map((it, i) => (
      <g key={it} transform={`translate(0 ${-160 + i * 76})`}>
        <rect x={-140} y={-22} width={44} height={44} rx={10} fill={i < 4 ? GREEN : '#fff'} {...ol(4)} />
        {i < 4 && <path d="M-130 0 L-120 10 L-104 -10" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
        <Txt x={-80} size={30} anchor="start" weight={800}>{it}</Txt>
      </g>
    ))}
  </g>
);

const SCREENS = [ScreenCover, ScreenMenu, ScreenRecipe, ScreenList];

/** Celular com troca de telas: pages = lista de [frame, índice]. */
export const AppPhone: React.FC<{f: number; pages: [number, number][]; id: string}> = ({f, pages, id}) => {
  let cur = 0, prev = 0, tSwitch = -999;
  for (const [fr, idx] of pages) if (f >= fr) { prev = cur; cur = idx; tSwitch = fr; }
  const k = Math.min(1, (f - tSwitch) / 8);
  const e = 1 - Math.pow(1 - k, 3);
  const Cur = SCREENS[cur], Prev = SCREENS[prev];
  const shine = ((f % 70) / 70) * 700 - 350;
  return (
    <g>
      <rect x={-190} y={-330} width={380} height={660} rx={50} fill={INK} />
      <clipPath id={id}><rect x={-166} y={-300} width={332} height={600} rx={30} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {k < 1 && <g transform={`translate(${-332 * e} 0)`}><Prev f={f} /></g>}
        <g transform={`translate(${k < 1 ? 332 * (1 - e) : 0} 0)`}><Cur f={f} /></g>
        <path d={`M${shine} -320 L${shine + 60} -320 L${shine - 140} 320 L${shine - 200} 320 Z`} fill="#fff" opacity={0.15} />
      </g>
      <rect x={-40} y={-318} width={80} height={10} rx={5} fill="#444" />
    </g>
  );
};
