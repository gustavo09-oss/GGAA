import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {Ana, POSES, mix} from './Stickman';
import {Pop, Txt, INK, GREEN, RED, YELLOW, BG, sec, ease, pop, clamp01} from './lib';
import {Scale, XMark, Check, Clock, Wallet, Fridge, Pizza, Donut, Fries, Bulb, Sparkle, Phone} from './Scenes';
import {
  ln, ol, FLOOR, Bathroom, Kitchen, Market, Park, Rays, Apple, Carrot, Broccoli, Egg, Tomato, Coffee, Omelette,
  MealPlate, FruitBowl, Salad, Stamp, Confetti, SpeedLines, Scribble, Bubble, Hand, AppPhone,
} from './World';

type SP = {start: number};
const useAt = (start: number) => (s: number) => sec(s - start);

const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, h = 300) => {
  const t = (f - a) / d;
  if (t < 0 || t > 1) return null;
  return {x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * h, r: t * 540};
};

/* 1. GANCHO — banheiro, balança */
export const S_Hook: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const x = interpolate(f, [0, at(0.8)], [-120, 540], {extrapolateRight: 'clamp'});
  const up = ease(f, at(0.8), at(1.0));
  const walking = f < at(0.8);
  const spinning = f >= at(1.1) && f < at(2.0);
  const label = f < at(1.1) ? '- - -' : spinning ? `${60 + ((f * 7) % 39)},${f % 10}` : '+2 kg';
  const shake = f > at(2.0) && f < at(2.5) ? Math.sin(f * 2.5) * 8 : 0;
  const angry = f > at(2.6);
  return (
    <g>
      <Bathroom f={f} />
      <g transform={`translate(${540 + shake} ${FLOOR - 52}) scale(1.3)`}>
        <Scale f={f} color={f < at(2.0) ? INK : RED} label={label} arrow={f > at(2.0) ? 'up' : undefined} />
      </g>
      <Ana frame={f} x={x} y={FLOOR - up * 104} s={1.4} walk={walking}
        pose={mix(POSES.idle, POSES.headHold, ease(f, at(2.5), at(2.8)))}
        mood={angry ? 'angry' : f > at(2.0) ? 'shock' : 'neutral'} />
      <Pop frame={f} at={at(2.6)} x={260} y={330}>
        <g><ellipse rx={130} ry={90} fill="#fff" {...ol()} /><circle cx={90} cy={110} r={16} fill="#fff" {...ol(6)} /><Txt size={110} fill={RED}>?!</Txt></g>
      </Pop>
      {angry && <g transform="translate(560 400)"><Scribble f={f} /></g>}
    </g>
  );
};

/* 2. CAOS — receita longa, relógio, nota do mercado */
export const S_Chaos: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const rec = clamp01((f - at(4.8)) / 40);
  const steps = Math.min(27, Math.max(1, Math.floor((f - at(4.8)) / 2)));
  const rcpt = clamp01((f - at(7.6)) / 30);
  const total = Math.floor(287 * rcpt);
  return (
    <g>
      <Kitchen f={f} />
      {/* receita desenrolando */}
      <Pop frame={f} at={at(4.8)} x={200} y={250} rot={-6} bob={3}>
        <g>
          <rect x={-130} y={-60} width={260} height={120 + rec * 520} fill="#fff" {...ol()} />
          <Txt y={-20} size={32}>RECEITA</Txt>
          {Array.from({length: Math.floor(rec * 11)}).map((_, i) => (
            <path key={i} d={`M-100 ${40 + i * 45} L${60 - (i % 3) * 30} ${40 + i * 45}`} {...ln} strokeWidth={6} />
          ))}
          <rect x={-110} y={80 + rec * 520} width={220} height={60} rx={14} fill={RED} {...ol(6)} />
          <Txt y={110 + rec * 520} size={32} fill="#fff">Passo {steps}/40</Txt>
        </g>
      </Pop>
      <Pop frame={f} at={at(5.6)} x={880} y={330}>
        <g><Clock f={f * 2} /><Txt y={130} size={44} fill={RED}>3h20</Txt></g>
      </Pop>
      {/* nota fiscal */}
      <Pop frame={f} at={at(7.6)} x={860} y={560} rot={5} bob={3}>
        <g>
          <path d={`M-110 0 L110 0 L110 ${80 + rcpt * 460} L-110 ${80 + rcpt * 460} Z`} fill="#fff" {...ol(7)} />
          {Array.from({length: Math.floor(rcpt * 9)}).map((_, i) => (
            <g key={i}><path d={`M-80 ${40 + i * 44} L10 ${40 + i * 44}`} {...ln} strokeWidth={5} /><path d={`M50 ${40 + i * 44} L80 ${40 + i * 44}`} {...ln} strokeWidth={5} /></g>
          ))}
          <Txt y={50 + rcpt * 460} size={44} fill={RED}>R$ {total}</Txt>
        </g>
      </Pop>
      <Ana frame={f} x={520} y={FLOOR} s={1.4} pose={POSES.headHold} mood="angry" />
      {[0, 1].map((i) => {
        const t = ((f + i * 15) % 30) / 30;
        return <path key={i} d={`M${440 + i * 170} ${720 + t * 70} q-12 20 0 30 q12 -10 0 -30 Z`} fill="#8EC9F0" {...ol(4)} opacity={1 - t} />;
      })}
      <Pop frame={f} at={at(8.6)} x={230} y={1120} s={0.9}><Wallet f={f} start={at(8.6)} /></Pop>
      <g transform="translate(690 560)"><Scribble f={f} /></g>
    </g>
  );
};

/* 3. GELADEIRA DE MADRUGADA */
export const S_Fridge: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const open = ease(f, at(10.6), at(11.2));
  const eating = f > at(13.2);
  return (
    <g>
      <Kitchen f={f} night />
      <path d={`M440 760 L1000 ${FLOOR + 40} L440 ${FLOOR + 40} Z`} fill={YELLOW} opacity={0.25 * open} />
      <g transform={`translate(290 ${FLOOR - 270})`}><Fridge open={open} /></g>
      <g transform="translate(960 860)">
        <rect x={-110} y={-44} width={220} height={88} rx={14} fill="#222" {...ol(6)} />
        <Txt size={52} fill={RED}>{(f >> 4) % 2 ? '02:14' : '02 14'}</Txt>
      </g>
      <Ana frame={f} x={700} y={FLOOR} s={1.4} face={-1}
        pose={eating ? POSES.eat : mix(POSES.idle, {...POSES.reach, ra: [-80, -70]}, open)}
        mood={eating ? 'chew' : 'sad'} />
      {!eating && open > 0.9 && <Pop frame={f} at={at(11.2)} x={280} y={950} s={0.8}><Pizza /></Pop>}
      <Pop frame={f} at={at(13.4)} x={880} y={520}><Donut /></Pop>
      <Pop frame={f} at={at(13.8)} x={640} y={430}><Fries /></Pop>
      <Pop frame={f} at={at(14.2)} x={420} y={560} s={0.8}><Pizza /></Pop>
      <Pop frame={f} at={at(14.8)} x={180} y={330} s={0.9}><XMark /></Pop>
    </g>
  );
};

/* 4. IDEIA */
export const S_Idea: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const t = ease(f, at(16.2), at(16.6));
  return (
    <g>
      <Rays f={f} c="#E9F5EE" cx={540} cy={420} />
      <Pop frame={f} at={at(16.2)} x={540} y={320} s={1.2}><Bulb f={f} /></Pop>
      <Ana frame={f} x={540} y={FLOOR} s={1.4} pose={mix(POSES.idle, POSES.pointUp, t)} mood={t > 0.5 ? 'grin' : 'shock'} />
      <g transform="translate(540 1500)"><Stamp f={f} at={at(17.0)} text="SIMPLES!" size={90} /></g>
      {[[200, 300], [880, 260], [160, 900], [920, 880]].map(([x, y], i) => (
        <Pop key={i} frame={f} at={at(16.4) + i * 3} x={x} y={y}><Sparkle f={f + i * 9} c={i % 2 ? YELLOW : GREEN} /></Pop>
      ))}
    </g>
  );
};

/* 5. PRODUTO — demo do app */
export const S_Product: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const k = pop(f, at(19.0), 14);
  const sw = [at(22.0), at(23.4), at(24.8)];
  const names = ['Plano Prato Leve', 'Cardápio', 'Receitas', 'Lista'];
  let idx = 0; sw.forEach((s, i) => { if (f >= s) idx = i + 1; });
  const swipe = sw.map((s) => clamp01((f - (s - 10)) / 10)).find((v) => v > 0 && v < 1);
  return (
    <g>
      <Rays f={f} c="#E9F5EE" cx={620} cy={620} />
      <g transform={`translate(620 ${640 + Math.sin(f / 12) * 10}) rotate(${-3 + Math.sin(f / 20) * 2}) scale(${k * 1.15})`}>
        <AppPhone f={f} id="ph1" pages={[[0, 0], [sw[0], 1], [sw[1], 2], [sw[2], 3]]} />
        {swipe !== undefined && <g transform={`translate(${120 - swipe * 220} ${120}) rotate(-10)`}><Hand /></g>}
      </g>
      <g transform={`translate(620 1140) scale(${f >= at(19.4) ? 1 + Math.max(0, 0.15 - ((f - Math.max(at(19.4), ...sw.filter((s) => f >= s))) * 0.02)) : 0})`}>
        <rect x={-210} y={-50} width={420} height={100} rx={50} fill={GREEN} {...ol(7)} />
        <Txt size={idx === 0 ? 36 : 46} fill="#fff">{names[idx]}</Txt>
      </g>
      <Ana frame={f} x={180} y={FLOOR} s={1.05} pose={POSES.pointUp} mood="happy" />
      {[[300, 240, 0], [950, 250, 12], [230, 760, 22], [990, 820, 7]].map(([x, y, d], i) => (
        <Pop key={i} frame={f} at={at(19.3) + d} x={x} y={y} bob={10}><Sparkle f={f + i * 10} /></Pop>
      ))}
    </g>
  );
};

/* 6. CARDÁPIO — dias passando */
const DAYS = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
export const S_Menu: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const day = Math.min(6, Math.max(0, Math.floor((f - at(27.2)) / 14)));
  const meals: [string, React.ReactNode[]][] = [
    ['Café', [<FruitBowl key="a" />, <Coffee key="b" f={f} />, <Apple key="c" />]],
    ['Almoço', [<MealPlate key="a" />, <Salad key="b" />, <MealPlate key="c" />]],
    ['Jantar', [<Omelette key="a" />, <Salad key="b" />, <Omelette key="c" />]],
  ];
  return (
    <g>
      <Kitchen f={f} />
      <rect x={-200} y={-200} width={1500} height={2600} fill={BG} opacity={0.55} />
      <Pop frame={f} at={at(26.1)} x={540} y={560} bob={3}>
        <g>
          <rect x={-440} y={-380} width={880} height={760} rx={40} fill="#fff" {...ol()} />
          <rect x={-440} y={-380} width={880} height={110} rx={40} fill={GREEN} {...ol()} />
          <Txt y={-325} size={48} fill="#fff">CARDÁPIO DA SEMANA</Txt>
          {DAYS.map((d, i) => (
            <g key={d} transform={`translate(${-375 + i * 125} -215)`}>
              <rect x={-54} y={-30} width={108} height={60} rx={30} fill={i === day ? YELLOW : i < day ? '#E3F4EA' : BG} {...ol(5)} />
              <Txt size={28}>{d}</Txt>
            </g>
          ))}
          {meals.map(([name, foods], r) => (
            <g key={name} transform={`translate(0 ${-80 + r * 160}) scale(${pop(f, at(26.4 + r * 0.3))})`}>
              <rect x={-400} y={-66} width={800} height={132} rx={24} fill={BG} {...ol(5)} />
              <Txt x={-370} size={44} anchor="start">{name}</Txt>
              <g transform={`translate(70 0) scale(${0.8 + (day % 2 ? 0 : 0.05)})`}>{foods[(day + r) % 3]}</g>
              <g transform={`translate(190 0) scale(0.55)`}>{foods[(day + r + 1) % 3]}</g>
              <g transform={`translate(330 0) scale(${pop(f, at(28.6 + r * 0.3))})`}><Check r={40} /></g>
            </g>
          ))}
        </g>
      </Pop>
      <Ana frame={f} x={540} y={FLOOR + 120} s={0.95} pose={POSES.thumbsUp} thumb mood="happy" />
      <g transform="translate(820 1150)"><Stamp f={f} at={at(29.2)} text="É SÓ SEGUIR" size={54} rot={-8} /></g>
    </g>
  );
};

/* 7. COZINHANDO — 15 minutos */
export const S_Cook: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const prog = ease(f, at(31.2), at(35.0));
  const R = 110, C = 2 * Math.PI * R;
  const done = f >= at(35.0);
  const items: [number, React.ReactNode, number, number][] = [
    [31.4, <Tomato key="t" />, -60, 300], [31.9, <Egg key="e" />, 1100, 260], [32.4, <Broccoli key="b" />, -60, 500], [32.9, <Carrot key="c" />, 1100, 480], [33.4, <Egg key="e2" />, -60, 380],
  ];
  return (
    <g>
      <Kitchen f={f} stove />
      {/* panela no fogão */}
      <g transform={`translate(730 ${985 + (f % 8 < 4 && !done ? -3 : 0)})`}>
        <path d="M100 -10 L190 -30" {...ln} strokeWidth={14} />
        <path d="M-110 -30 L110 -30 Q110 40 0 40 Q-110 40 -110 -30 Z" fill={INK} />
        <circle cx={-40} cy={-40} r={18} fill={YELLOW} /><circle cx={0} cy={-44} r={16} fill={GREEN} /><circle cx={40} cy={-38} r={15} fill={RED} />
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 12) % 36) / 36;
          return <path key={i} d={`M${-50 + i * 50} ${-60 - t * 100} q 12 -15 0 -30 q -12 -15 0 -30`} {...ln} strokeWidth={6} stroke="#9A9A9A" opacity={1 - t} />;
        })}
      </g>
      {items.map(([s, el, x0, y0], i) => {
        const p = fly(f, at(s), 15, x0, y0, 730, 950, 260);
        return p && <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>{el}</g>;
      })}
      <Ana frame={f} x={400} y={FLOOR} s={1.4} pose={POSES.stir} mood={done ? 'grin' : 'happy'} />
      <path d={`M${581} ${928} L${690 + Math.sin(f / 3) * 30} ${960}`} {...ln} stroke="#B9783F" strokeWidth={12} />
      {/* timer */}
      <Pop frame={f} at={at(31.1)} x={850} y={300} s={1} bob={4}>
        <g>
          <circle r={R} fill="#fff" {...ol()} />
          <circle r={R} fill="none" stroke={GREEN} strokeWidth={22} strokeDasharray={`${C * prog} ${C}`} transform="rotate(-90)" strokeLinecap="round" />
          <Txt y={-8} size={done ? 70 : 92} fill={done ? GREEN : INK}>{done ? 'OK!' : Math.max(1, Math.ceil(15 * (1 - prog)))}</Txt>
          <Txt y={58} size={30}>{done ? '' : 'min'}</Txt>
          <path d="M-20 -128 L20 -128 M0 -128 L0 -112" {...ln} />
        </g>
      </Pop>
      <Pop frame={f} at={at(35.0)} x={260} y={600} s={1.6}><Omelette /></Pop>
      <g transform="translate(540 1520)"><Stamp f={f} at={at(35.2)} text="PRONTO!" size={80} /></g>
      <Confetti f={f} at={at(35.1)} x={260} y={600} n={30} />
    </g>
  );
};

/* 8. MERCADO — lista pronta */
export const S_Shop: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const list = ['Ovos', 'Tomate', 'Brócolis', 'Frutas'];
  const grabs: [number, React.ReactNode][] = [[37.0, <Egg key="e" />], [37.6, <Tomato key="t" />], [38.2, <Broccoli key="b" />], [38.8, <Apple key="a" />]];
  const cartX = 620;
  const inCart = grabs.filter(([s]) => f >= at(s) + 15).length;
  return (
    <g>
      <Market f={f} scroll={f * 7} />
      {grabs.map(([s, el], i) => {
        const p = fly(f, at(s), 15, 900 - i * 60, 640 + (i % 2) * 300, cartX + 20, 1170, 200);
        return p && <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r / 3})`}>{el}</g>;
      })}
      <Ana frame={f} x={380} y={FLOOR} s={1.05} pose={POSES.pushCart} walk mood="happy" />
      <g transform={`translate(${cartX} ${FLOOR - 110})`}>
        <path d="M-100 -165 L-70 -60" {...ln} />
        {inCart > 0 && <circle cx={0} cy={-50} r={26} fill="#fff" {...ol(5)} />}
        {inCart > 1 && <circle cx={50} cy={-54} r={26} fill={RED} {...ol(5)} />}
        {inCart > 2 && <circle cx={95} cy={-48} r={26} fill={GREEN} {...ol(5)} />}
        {inCart > 3 && <circle cx={30} cy={-80} r={24} fill={RED} {...ol(5)} />}
        <path d="M-90 -60 L-70 -60 L-40 60 L120 60 L140 -30 L-55 -30" fill="#fff" {...ol()} />
        <path d="M-50 0 L130 0 M10 -30 L20 60 M70 -30 L70 60" {...ln} strokeWidth={5} />
        <circle cx={-20} cy={80} r={18} fill="#fff" {...ol()} />
        <circle cx={100} cy={80} r={18} fill="#fff" {...ol()} />
        <path d={`M-20 80 L${-20 + Math.cos(f / 3) * 14} ${80 + Math.sin(f / 3) * 14}`} {...ln} strokeWidth={5} />
      </g>
      <SpeedLines f={f} x={260} y={1000} />
      <Pop frame={f} at={at(36.6)} x={240} y={330} rot={-4} bob={4}>
        <g>
          <rect x={-200} y={-230} width={400} height={460} rx={20} fill="#fff" {...ol()} />
          <rect x={-200} y={-230} width={400} height={90} rx={20} fill={GREEN} {...ol()} />
          <Txt y={-185} size={40} fill="#fff">LISTA</Txt>
          {list.map((it, i) => {
            const k = pop(f, at(37.0 + i * 0.6) + 15);
            return (
              <g key={it} transform={`translate(0 ${-80 + i * 82})`}>
                <rect x={-170} y={-28} width={56} height={56} rx={12} fill="#fff" {...ol(6)} />
                <g transform={`translate(-142 0) scale(${k})`}><path d="M-18 0 L-4 14 L20 -16" {...ln} stroke={GREEN} strokeWidth={11} /></g>
                <Txt x={-90} size={44} anchor="start" weight={800}>{it}</Txt>
              </g>
            );
          })}
        </g>
      </Pop>
      <g transform="translate(540 1520)"><Stamp f={f} at={at(40.0)} text="ZERO ESTRESSE" size={66} /></g>
    </g>
  );
};

/* 9. FELIZ — parque, amiga, energia */
export const S_Happy: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const running = f < at(44.0);
  const scroll = running ? f * 9 : at(44.0) * 9;
  const jump = running ? 0 : Math.max(0, Math.sin((f - at(44.0)) / 6)) * 80;
  const fx = interpolate(f, [at(42.6), at(43.8)], [1250, 860], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const energy = ease(f, at(42.4), at(45.0));
  return (
    <g>
      <Park f={f} scroll={scroll} />
      <Ana frame={f} x={420} y={FLOOR} s={1.25} pose={running ? POSES.run : POSES.cheer} walk={running} walkSpeed={2.5} mood="grin" jump={jump} />
      {running && <SpeedLines f={f} x={330} y={900} />}
      <Ana frame={f} x={fx} y={FLOOR} s={1.15} friend face={-1} walk={f < at(43.8)} pose={f < at(43.8) ? POSES.idle : POSES.wave} mood="happy" />
      <Pop frame={f} at={at(44.2)} x={800} y={560}><Bubble text="Tá radiante, hein!" w={460} tail="right" /></Pop>
      <Pop frame={f} at={at(42.3)} x={250} y={300} bob={4}>
        <g>
          <rect x={-200} y={-70} width={400} height={140} rx={30} fill="#fff" {...ol()} />
          <Txt y={-28} size={34}>ENERGIA</Txt>
          <rect x={-160} y={4} width={320} height={40} rx={20} fill={BG} {...ol(5)} />
          <rect x={-156} y={8} width={312 * energy} height={32} rx={16} fill={GREEN} />
        </g>
      </Pop>
      <Confetti f={f} at={at(44.6)} x={420} y={700} />
      <g transform="translate(540 1520)"><Stamp f={f} at={at(45.0)} text="NO CONTROLE" size={74} /></g>
    </g>
  );
};

/* 10. OFERTA — o que você recebe */
export const S_Offer: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const rows: [string, React.ReactNode][] = [
    ['Cardápio semanal', <g key="1"><rect x={-30} y={-28} width={60} height={56} rx={8} fill="#fff" {...ol(5)} /><path d="M-30 -12 L30 -12" {...ln} strokeWidth={5} /></g>],
    ['Receitas de 15 min', <g key="2" transform="scale(0.36)"><Clock f={f} /></g>],
    ['Lista de compras', <g key="3"><rect x={-24} y={-32} width={48} height={64} rx={6} fill="#fff" {...ol(5)} /><path d="M-12 -12 L12 -12 M-12 4 L12 4 M-12 18 L6 18" {...ln} strokeWidth={4} /></g>],
    ['Acesso no celular', <g key="4"><rect x={-20} y={-34} width={40} height={68} rx={8} fill={GREEN} {...ol(5)} /></g>],
  ];
  return (
    <g>
      <Rays f={f} c="#FFF3C9" cx={540} cy={500} />
      <Pop frame={f} at={at(47.5)} x={540} y={560} bob={3}>
        <g>
          <rect x={-420} y={-400} width={840} height={800} rx={40} fill="#fff" {...ol()} />
          <rect x={-420} y={-400} width={840} height={120} rx={40} fill={GREEN} {...ol()} />
          <Txt y={-340} size={58} fill="#fff">VOCÊ RECEBE</Txt>
          {rows.map(([t, icon], i) => (
            <g key={t} transform={`translate(0 ${-200 + i * 150}) scale(${pop(f, at(47.8 + i * 0.45))})`}>
              <rect x={-380} y={-58} width={760} height={116} rx={24} fill={BG} {...ol(5)} />
              <g transform="translate(-310 0)">{icon}</g>
              <Txt x={-240} size={46} anchor="start" weight={800}>{t}</Txt>
              <g transform="translate(320 0) scale(0.6)"><Check r={50} /></g>
            </g>
          ))}
        </g>
      </Pop>
      <Ana frame={f} x={190} y={FLOOR + 140} s={0.95} pose={POSES.thumbsUp} thumb mood="grin" />
      <g transform={`translate(700 1250) rotate(-6) scale(${pop(f, at(50.0), 10) * (1 + Math.sin(f / 5) * 0.03)})`}>
        <path d="M-230 -110 L170 -110 L250 0 L170 110 L-230 110 Z" fill={YELLOW} {...ol()} />
        <circle cx={175} cy={0} r={16} fill={BG} {...ol(6)} />
        <Txt x={-200} y={-62} size={36} anchor="start" weight={800}>só hoje por</Txt>
        <Txt x={-20} y={22} size={100}>R$ 9,90</Txt>
      </g>
      <Confetti f={f} at={at(50.1)} x={700} y={1150} n={36} />
    </g>
  );
};

/* 11. CTA */
export const S_CTA: React.FC<SP> = ({start}) => {
  const f = useCurrentFrame(); const at = useAt(start);
  const pulse = 1 + Math.sin(f / 5) * 0.05;
  const tc = (f % 40) / 40;
  const tap = tc < 0.2 ? tc / 0.2 : tc < 0.4 ? 1 - (tc - 0.2) / 0.2 : 0;
  return (
    <g>
      <Rays f={f} c="#E9F5EE" cx={540} cy={1000} />
      <g transform={`translate(330 ${520 + Math.sin(f / 12) * 8}) rotate(-6) scale(${pop(f, at(52.7), 14) * 0.66})`}><Phone f={f} /></g>
      <Pop frame={f} at={at(53.0)} x={800} y={430} rot={8}>
        <g>
          <path d="M-170 -110 L130 -110 L210 0 L130 110 L-170 110 Z" fill={YELLOW} {...ol()} />
          <circle cx={135} cy={0} r={16} fill={BG} {...ol(6)} />
          <Txt x={-150} y={-60} size={36} anchor="start" weight={800}>por apenas</Txt>
          <Txt x={0} y={22} size={84}>R$ 9,90</Txt>
        </g>
      </Pop>
      <Ana frame={f} x={190} y={FLOOR} s={1.1} pose={POSES.pointRight} mood="grin" />
      <g transform={`translate(640 1060) scale(${pop(f, at(52.9), 14) * pulse})`}>
        <rect x={-300} y={-80} width={600} height={160} rx={80} fill={GREEN} {...ol()} />
        <Txt y={-2} size={74} fill="#fff">SAIBA MAIS</Txt>
      </g>
      <g transform={`translate(${900 - tap * 10} ${1140 - tap * 30}) scale(${pop(f, at(53.3))})`}>
        <Hand />
        {tap > 0.6 && <g stroke={INK} strokeWidth={6} strokeLinecap="round"><path d="M-10 -100 L-26 -122" /><path d="M14 -108 L14 -134" /><path d="M38 -100 L54 -122" /></g>}
      </g>
      <g transform={`translate(640 ${870 - Math.abs(Math.sin(f / 6)) * 24})`}>
        <path d="M0 -50 L0 30 M-30 0 L0 30 L30 0" {...ln} stroke={GREEN} strokeWidth={12} />
      </g>
      <Confetti f={f} at={at(52.8)} x={540} y={300} />
    </g>
  );
};
