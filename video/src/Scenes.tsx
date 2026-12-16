import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {Ana, POSES, mix} from './Stickman';
import {Pop, Txt, stroke, INK, GREEN, RED, BG, YELLOW, sec, ease, pop, SW} from './lib';

type SP = {start: number};
const W = 1080;

/* ---------- objetos ---------- */

export const Scale: React.FC<{f: number; color: string; label: string; arrow?: 'up' | 'down'}> = ({f, color, label, arrow}) => {
  const blink = Math.floor(f / 8) % 2 === 0;
  return (
    <g>
      <rect x={-170} y={-40} width={340} height={80} rx={30} {...stroke} fill="#fff" />
      <rect x={-80} y={-28} width={160} height={46} rx={10} {...stroke} strokeWidth={6} fill={color} />
      <Txt y={-5} size={34} fill="#fff">{label}</Txt>
      {arrow && blink && (
        <path
          d={arrow === 'up' ? 'M110 -14 L130 -34 L150 -14 M130 -34 L130 10' : 'M110 -10 L130 10 L150 -10 M130 10 L130 -34'}
          {...stroke}
          stroke={color}
        />
      )}
    </g>
  );
};

export const XMark: React.FC<{c?: string}> = ({c = RED}) => (
  <g>
    <circle r={60} fill={c} />
    <path d="M-24 -24 L24 24 M24 -24 L-24 24" {...stroke} stroke="#fff" strokeWidth={14} />
  </g>
);

export const Check: React.FC<{r?: number}> = ({r = 60}) => (
  <g>
    <circle r={r} fill={GREEN} />
    <path d={`M${-r * 0.42} 0 L${-r * 0.1} ${r * 0.32} L${r * 0.45} ${-r * 0.3}`} {...stroke} stroke="#fff" strokeWidth={r * 0.22} />
  </g>
);

export const Recipe: React.FC = () => (
  <g>
    <path d="M-90 -150 L90 -150 L90 150 L-90 150 Z" {...stroke} fill="#fff" />
    <Txt y={-112} size={28}>RECEITA</Txt>
    {[-70, -40, -10, 20, 50, 80, 110].map((yy, i) => (
      <path key={i} d={`M-60 ${yy} L${40 - (i % 3) * 18} ${yy}`} {...stroke} strokeWidth={6} />
    ))}
    <Txt x={0} y={175} size={30} fill={RED}>3h20</Txt>
  </g>
);

export const Clock: React.FC<{f: number}> = ({f}) => (
  <g>
    <circle r={80} {...stroke} fill="#fff" />
    <path d="M-30 -92 L30 -92" {...stroke} />
    <g transform={`rotate(${f * 18})`}><path d="M0 0 L0 -58" {...stroke} stroke={RED} /></g>
    <g transform={`rotate(${f * 1.5})`}><path d="M0 0 L0 -38" {...stroke} /></g>
    <circle r={8} fill={INK} />
  </g>
);

export const Wallet: React.FC<{f: number; start: number}> = ({f, start}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const t = ((f - start + i * 9) % 30) / 30;
      return (
        <g key={i} transform={`translate(${(i - 1) * 40 + t * (i - 1) * 50} ${-60 - t * 120})`} opacity={1 - t}>
          <circle r={24} {...stroke} strokeWidth={6} fill={YELLOW} />
          <Txt size={26}>$</Txt>
        </g>
      );
    })}
    <rect x={-95} y={-55} width={190} height={120} rx={18} {...stroke} fill="#fff" />
    <path d="M30 -10 L95 -10 L95 30 L30 30 Z" {...stroke} />
    <circle cx={52} cy={10} r={7} fill={INK} />
  </g>
);

export const Fridge: React.FC<{open: number}> = ({open}) => (
  <g>
    <rect x={-150} y={-330} width={300} height={600} rx={24} {...stroke} fill="#FFF6C8" />
    {[-180, -40, 100].map((yy) => (
      <path key={yy} d={`M-130 ${yy} L130 ${yy}`} {...stroke} strokeWidth={6} />
    ))}
    {/* porta abrindo */}
    <g transform={`translate(-150 0) scale(${1 - open * 0.75} 1)`}>
      <rect x={0} y={-330} width={300} height={600} rx={24} {...stroke} fill="#fff" />
      <path d="M260 -260 L260 -150" {...stroke} />
    </g>
  </g>
);

export const Pizza: React.FC = () => (
  <g>
    <path d="M-60 -50 L60 -50 L0 80 Z" {...stroke} fill="#F7C873" />
    <path d="M-66 -54 Q0 -80 66 -54" {...stroke} strokeWidth={14} />
    <circle cx={-12} cy={-20} r={10} fill={RED} />
    <circle cx={16} cy={10} r={10} fill={RED} />
  </g>
);

export const Donut: React.FC = () => (
  <g>
    <circle r={55} {...stroke} fill="#F2A7B5" />
    <circle r={18} {...stroke} fill={BG} />
  </g>
);

export const Fries: React.FC = () => (
  <g>
    {[-30, -12, 6, 24].map((xx, i) => (
      <rect key={i} x={xx} y={-70 + (i % 2) * 14} width={14} height={70} {...stroke} fill={YELLOW} strokeWidth={5} />
    ))}
    <path d="M-50 -10 L50 -10 L38 70 L-38 70 Z" {...stroke} fill={RED} />
  </g>
);

export const Bulb: React.FC<{f: number}> = ({f}) => {
  const g = 1 + Math.sin(f / 4) * 0.08;
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a}) scale(${g})`}>
          <path d="M0 -110 L0 -140" {...stroke} stroke={GREEN} />
        </g>
      ))}
      <circle r={70} {...stroke} fill={GREEN} />
      <path d="M-26 70 L26 70 L26 100 L-26 100 Z" {...stroke} fill="#fff" />
      <path d="M-20 -10 Q0 20 20 -10" {...stroke} stroke="#fff" />
    </g>
  );
};

export const Plate: React.FC<{r?: number}> = ({r = 60}) => (
  <g>
    <circle r={r} {...stroke} fill="#fff" strokeWidth={6} />
    <circle r={r * 0.65} {...stroke} fill="none" strokeWidth={4} />
    <path d={`M${-r * 0.3} ${r * 0.25} Q${-r * 0.3} ${-r * 0.35} ${r * 0.35} ${-r * 0.35} Q${r * 0.35} ${r * 0.25} ${-r * 0.3} ${r * 0.25} Z`} fill={GREEN} />
    <path d={`M${-r * 0.3} ${r * 0.25} L${r * 0.2} ${-r * 0.2}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Capa do produto num celular */
export const Phone: React.FC<{f: number; s?: number}> = ({f}) => {
  const shine = ((f % 60) / 60) * 600 - 300;
  return (
    <g>
      <rect x={-190} y={-330} width={380} height={660} rx={50} fill={INK} />
      <rect x={-166} y={-300} width={332} height={600} rx={30} fill={GREEN} />
      <rect x={-40} y={-318} width={80} height={10} rx={5} fill="#444" />
      <Txt y={-210} size={58} fill="#fff">PLANO</Txt>
      <Txt y={-150} size={58} fill="#fff">PRATO</Txt>
      <Txt y={-90} size={58} fill={YELLOW}>LEVE</Txt>
      <g transform="translate(0 60)"><Plate r={90} /></g>
      <Txt y={200} size={26} fill="#fff" weight={800}>cardápio • receitas • lista</Txt>
      <rect x={-120} y={232} width={240} height={44} rx={22} fill="#fff" />
      <Txt y={254} size={24} fill={GREEN}>GUIA DIGITAL</Txt>
      <clipPath id="ph"><rect x={-166} y={-300} width={332} height={600} rx={30} /></clipPath>
      <g clipPath="url(#ph)">
        <path d={`M${shine} -320 L${shine + 60} -320 L${shine - 140} 320 L${shine - 200} 320 Z`} fill="#fff" opacity={0.18} />
      </g>
    </g>
  );
};

export const Sparkle: React.FC<{f: number; c?: string}> = ({f, c = GREEN}) => {
  const k = 0.7 + Math.abs(Math.sin(f / 6)) * 0.5;
  return (
    <g transform={`scale(${k}) rotate(${f * 2})`}>
      <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30 Z" fill={c} />
    </g>
  );
};

/* ---------- fundo vivo ---------- */
export const Doodles: React.FC<{f: number; tint?: string}> = ({f, tint = '#E9E2D6'}) => (
  <g opacity={0.9}>
    {[
      [120, 260], [930, 340], [180, 1180], [960, 1060], [540, 120], [80, 760], [1000, 760],
    ].map(([x, y], i) => (
      <circle key={i} cx={x + Math.sin((f + i * 40) / 30) * 14} cy={y + Math.cos((f + i * 25) / 34) * 14} r={10 + (i % 3) * 6} fill={tint} />
    ))}
  </g>
);

/* ---------- cenas ---------- */

export const SceneHook: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const p = mix(POSES.idle, POSES.headHold, ease(f, at(2.7), at(3.1)));
  return (
    <g>
      <Pop frame={f} at={at(0.1)} x={540} y={1300} s={1.3} bob={0}>
        <Scale f={f} color={RED} label="+2 kg" arrow="up" />
      </Pop>
      <Ana frame={f} x={540} y={1250} s={1.45} pose={p} mood={f > at(2.8) ? 'angry' : 'sad'} />
      <Pop frame={f} at={at(1.0)} x={250} y={330} s={1}>
        <g>
          <ellipse rx={130} ry={90} {...stroke} fill="#fff" />
          <circle cx={90} cy={110} r={16} {...stroke} fill="#fff" strokeWidth={6} />
          <Txt size={110} fill={RED}>?!</Txt>
        </g>
      </Pop>
      <Pop frame={f} at={at(2.8)} x={830} y={360} s={1.1}>
        <XMark />
      </Pop>
    </g>
  );
};

export const SceneChaos: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const shake = Math.sin(f * 1.3) * 3;
  return (
    <g>
      <g transform={`translate(${shake} 0)`}>
        <Ana frame={f} x={540} y={1290} s={1.45} pose={POSES.headHold} mood="angry" />
      </g>
      <Pop frame={f} at={at(5.3)} x={220} y={460} rot={-8}><Recipe /></Pop>
      <Pop frame={f} at={at(6.4)} x={860} y={430}><Clock f={f} /></Pop>
      <Pop frame={f} at={at(8.4)} x={840} y={880} s={1.05} rot={6}><Wallet f={f} start={at(8.4)} /></Pop>
      <Pop frame={f} at={at(9.0)} x={230} y={900} s={0.9}><XMark /></Pop>
    </g>
  );
};

export const SceneFridge: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const open = ease(f, at(11.0), at(11.6));
  const eating = f > at(13.8);
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#2B3445" opacity={0.12} />
      {/* lua */}
      <Pop frame={f} at={at(10.9)} x={880} y={230} s={1}>
        <path d="M30 -70 A75 75 0 1 0 30 70 A55 55 0 1 1 30 -70 Z" {...stroke} fill={YELLOW} strokeWidth={6} />
      </Pop>
      <g transform="translate(300 1020)">
        <Fridge open={open} />
      </g>
      <Ana
        frame={f}
        x={680}
        y={1310}
        s={1.4}
        face={-1}
        pose={eating ? POSES.eat : mix(POSES.idle, {...POSES.reach, ra: [-80, -70]}, open)}
        mood={eating ? 'chew' : 'sad'}
      />
      {!eating && open > 0.9 && (
        <Pop frame={f} at={at(11.6)} x={280} y={900} s={0.8}><Pizza /></Pop>
      )}
      <Pop frame={f} at={at(14.4)} x={860} y={520}><Donut /></Pop>
      <Pop frame={f} at={at(15.0)} x={600} y={420}><Fries /></Pop>
      <Pop frame={f} at={at(13.8)} x={250} y={420} s={0.9}><XMark /></Pop>
    </g>
  );
};

export const SceneIdea: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const t = ease(f, at(17.3), at(17.7));
  return (
    <g>
      <Ana frame={f} x={540} y={1330} s={1.4} pose={mix(POSES.idle, POSES.pointUp, t)} mood={t > 0.5 ? 'grin' : 'shock'} />
      <Pop frame={f} at={at(17.4)} x={540} y={330} s={1.2}><Bulb f={f} /></Pop>
    </g>
  );
};

export const SceneProduct: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const k = pop(f, at(20.1), 14);
  return (
    <g>
      <g transform={`translate(${560} ${620 + Math.sin(f / 12) * 10}) rotate(${-4 + Math.sin(f / 20) * 2}) scale(${k * 1.05})`}>
        <Phone f={f} />
      </g>
      {[
        [230, 300, 0], [890, 260, 12], [180, 820, 22], [910, 880, 7],
      ].map(([x, y, d], i) => (
        <Pop key={i} frame={f} at={at(20.4) + d} x={x} y={y} bob={10}><Sparkle f={f + i * 10} /></Pop>
      ))}
      <Ana frame={f} x={250} y={1310} s={1.05} pose={POSES.pointUp} mood="happy" />
      <Pop frame={f} at={at(22.8)} x={850} y={1150} s={1}>
        <g>
          <rect x={-150} y={-50} width={300} height={100} rx={50} {...stroke} fill="#fff" />
          <Txt size={40}>dieta chata</Txt>
        </g>
      </Pop>
      <Pop frame={f} at={at(23.4)} x={850} y={1150} s={1}>
        <path d="M-120 0 L120 0" {...stroke} stroke={RED} strokeWidth={10} />
      </Pop>
    </g>
  );
};

export const SceneMenu: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
  return (
    <g>
      <Pop frame={f} at={at(26.5)} x={540} y={480} s={1}>
        <g>
          <rect x={-420} y={-300} width={840} height={600} rx={36} {...stroke} fill="#fff" />
          <rect x={-420} y={-300} width={840} height={110} rx={36} {...stroke} fill={GREEN} />
          <Txt y={-246} size={50} fill="#fff">CARDÁPIO DA SEMANA</Txt>
          {days.map((d, i) => {
            const col = i % 4, row = Math.floor(i / 4);
            const cx = -315 + col * 210, cy = -90 + row * 220;
            return (
              <g key={d} transform={`translate(${cx} ${cy})`}>
                <rect x={-90} y={-80} width={180} height={190} rx={20} {...stroke} fill={BG} strokeWidth={6} />
                <Txt y={-46} size={34}>{d}</Txt>
                <g transform={`translate(0 40) scale(${pop(f, at(26.8 + i * 0.3))})`}>
                  <Check r={44} />
                </g>
              </g>
            );
          })}
          <g transform="translate(315 130)"><Plate r={70} /></g>
        </g>
      </Pop>
      <Ana frame={f} x={540} y={1380} s={1.0} pose={POSES.thumbsUp} thumb mood="happy" />
    </g>
  );
};

export const SceneCook: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const prog = ease(f, at(30.3), at(33.3));
  const R = 130, C = 2 * Math.PI * R;
  const mins = Math.max(0, Math.ceil(15 * (1 - prog)));
  const done = f > at(33.4);
  // panela na mão (posição da mão do braço direito com pose holdPan, escala 1.4)
  return (
    <g>
      <Pop frame={f} at={at(30.3)} x={540} y={480} s={1.1}>
        <g>
          <circle r={R} {...stroke} fill="#fff" />
          <circle r={R} fill="none" stroke={GREEN} strokeWidth={26} strokeDasharray={`${C * prog} ${C}`} transform="rotate(-90)" strokeLinecap="round" />
          <Txt y={-10} size={110} fill={done ? GREEN : INK}>{done ? '✓' : mins}</Txt>
          <Txt y={70} size={36}>{done ? 'PRONTO!' : 'min'}</Txt>
          <path d="M-20 -150 L20 -150 M0 -150 L0 -132" {...stroke} />
        </g>
      </Pop>
      <Ana frame={f} x={420} y={1320} s={1.4} pose={POSES.holdPan} mood={done ? 'grin' : 'happy'} />
      {/* panela */}
      <g transform={`translate(${595 + 110} ${913 + Math.sin(f / 11) * 5.6}) rotate(${Math.sin(f / 5) * 4})`}>
        <path d="M-40 0 L-110 0" {...stroke} strokeWidth={14} />
        <path d="M-30 -20 L150 -20 Q150 60 60 60 Q-30 60 -30 -20 Z" fill={INK} />
        <circle cx={40} cy={-30} r={18} fill={GREEN} />
        <circle cx={80} cy={-28} r={14} fill={RED} />
        <circle cx={110} cy={-30} r={12} fill={YELLOW} stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 12) % 36) / 36;
          return (
            <path key={i} d={`M${20 + i * 40} ${-50 - t * 90} q 12 -15 0 -30 q -12 -15 0 -30`} {...stroke} strokeWidth={6} stroke="#9A9A9A" opacity={1 - t} />
          );
        })}
      </g>
    </g>
  );
};

export const SceneShop: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const items = ['Frutas', 'Legumes', 'Frango', 'Ovos', 'Arroz'];
  const walkX = interpolate(f, [0, sec(6.4)], [180, 420]);
  return (
    <g>
      <Pop frame={f} at={at(34.3)} x={540} y={480} s={1} rot={-3}>
        <g>
          <path d="M-300 -330 L300 -330 L300 330 L-300 330 Z" {...stroke} fill="#fff" />
          <Txt y={-270} size={48}>LISTA DE COMPRAS</Txt>
          {items.map((it, i) => {
            const y = -170 + i * 105;
            const k = pop(f, at(35.6 + i * 0.8));
            return (
              <g key={it}>
                <rect x={-240} y={y - 34} width={68} height={68} rx={14} {...stroke} fill="#fff" strokeWidth={6} />
                <g transform={`translate(-206 ${y}) scale(${k})`}>
                  <path d="M-22 0 L-6 18 L26 -20" {...stroke} stroke={GREEN} strokeWidth={12} />
                </g>
                <Txt x={-140} y={y} size={52} anchor="start" weight={800}>{it}</Txt>
                {k > 0.5 && <path d={`M-140 ${y} L${-140 + it.length * 30} ${y}`} {...stroke} stroke={GREEN} strokeWidth={6} opacity={0.6} />}
              </g>
            );
          })}
        </g>
      </Pop>
      <Ana frame={f} x={walkX} y={1380} s={1.05} pose={POSES.pushCart} walk mood="happy" />
      {/* carrinho */}
      <g transform={`translate(${walkX + 243} ${1262})`}>
        <path d="M-100 -165 L-70 -60" {...stroke} />
        <path d="M-90 -60 L-70 -60 L-40 60 L120 60 L140 -30 L-55 -30" {...stroke} fill="#fff" />
        <circle cx={-20} cy={95} r={18} {...stroke} fill="#fff" transform={`rotate(${f * 8} -20 95)`} />
        <circle cx={100} cy={95} r={18} {...stroke} fill="#fff" />
        {pop(f, at(36.4)) > 0 && <circle cx={20} cy={-50} r={24} {...stroke} fill={GREEN} strokeWidth={5} />}
        {pop(f, at(37.2)) > 0 && <circle cx={70} cy={-48} r={22} {...stroke} fill={RED} strokeWidth={5} />}
        {pop(f, at(38.0)) > 0 && <rect x={90} y={-80} width={30} height={50} {...stroke} fill={YELLOW} strokeWidth={5} />}
      </g>
    </g>
  );
};

export const SceneHappy: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const jump = Math.max(0, Math.sin(f / 6)) * 70;
  return (
    <g>
      <Pop frame={f} at={at(40.6)} x={540} y={1330} s={1.3} bob={0}>
        <Scale f={f} color={GREEN} label="-1 kg" arrow="down" />
      </Pop>
      <Ana frame={f} x={540} y={1278} s={1.35} pose={POSES.cheer} mood="grin" jump={jump} />
      <Pop frame={f} at={at(41.6)} x={220} y={420}><Check r={70} /></Pop>
      <Pop frame={f} at={at(41.6)} x={860} y={380} s={1.2}>
        <path d="M0 40 C -70 -10, -50 -70, 0 -35 C 50 -70, 70 -10, 0 40 Z" {...stroke} fill={GREEN} strokeWidth={6} />
      </Pop>
      {[[160, 760], [920, 760], [540, 260], [300, 1080], [800, 1080]].map(([x, y], i) => (
        <Pop key={i} frame={f} at={at(41.0) + i * 4} x={x} y={y} bob={12}><Sparkle f={f + i * 7} c={i % 2 ? YELLOW : GREEN} /></Pop>
      ))}
      <Pop frame={f} at={at(43.8)} x={540} y={430} s={1}>
        <g>
          <rect x={-200} y={-55} width={400} height={110} rx={55} {...stroke} fill={GREEN} />
          <Txt size={50} fill="#fff">NO CONTROLE</Txt>
        </g>
      </Pop>
    </g>
  );
};

export const SceneCTA: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame();
  const at = (s: number) => sec(s - start);
  const pulse = 1 + Math.sin(f / 5) * 0.05;
  const tapCycle = (f % 40) / 40;
  const tap = tapCycle < 0.2 ? tapCycle / 0.2 : tapCycle < 0.4 ? 1 - (tapCycle - 0.2) / 0.2 : 0;
  const ctaOn = f >= at(50.2);
  return (
    <g>
      <g transform={`translate(330 ${560 + Math.sin(f / 12) * 8}) rotate(-6) scale(${pop(f, at(46.7), 14) * 0.62})`}>
        <Phone f={f} />
      </g>
      <Pop frame={f} at={at(46.9)} x={790} y={470} s={1.05} rot={8}>
        <g>
          <path d="M-170 -110 L130 -110 L210 0 L130 110 L-170 110 Z" {...stroke} fill={YELLOW} />
          <circle cx={135} cy={0} r={16} {...stroke} fill={BG} strokeWidth={6} />
          <Txt x={-150} y={-60} size={36} anchor="start" weight={800}>por apenas</Txt>
          <Txt x={0} y={22} size={84}>R$ 9,90</Txt>
        </g>
      </Pop>
      <Ana frame={f} x={200} y={1330} s={1.1} pose={ctaOn ? POSES.pointRight : POSES.thumbsUp} thumb={!ctaOn} mood="grin" />
      {ctaOn && (
        <g transform={`translate(620 ${1060}) scale(${pop(f, at(50.2), 14) * pulse})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={80} {...stroke} fill={GREEN} />
          <Txt y={-2} size={74} fill="#fff">SAIBA MAIS</Txt>
        </g>
      )}
      {ctaOn && (
        <g transform={`translate(${880 + tap * -10} ${1140 - tap * 30}) scale(${pop(f, at(50.6))})`}>
          {/* mão/cursor apontando */}
          <path d="M0 0 L0 -70 Q0 -84 14 -84 Q28 -84 28 -70 L28 -24 L60 -18 Q76 -14 74 4 L66 60 L10 60 L-28 14 Q-36 2 -24 -6 Q-12 -12 0 0 Z" {...stroke} fill="#fff" strokeWidth={7} />
          {tap > 0.6 && (
            <g stroke={INK} strokeWidth={6} strokeLinecap="round">
              <path d="M-10 -100 L-26 -122" /><path d="M14 -108 L14 -134" /><path d="M38 -100 L54 -122" />
            </g>
          )}
        </g>
      )}
      {ctaOn && (
        <g transform={`translate(620 ${880 + Math.abs(Math.sin(f / 6)) * -24})`}>
          <path d="M0 -50 L0 30 M-30 0 L0 30 L30 0" {...stroke} stroke={GREEN} strokeWidth={12} />
        </g>
      )}
    </g>
  );
};
