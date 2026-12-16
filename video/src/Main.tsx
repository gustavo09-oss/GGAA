import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing, Audio, staticFile} from 'remotion';
import TL from './timeline.json';
import {BG, YELLOW, sec, FONT} from './lib';
import {Doodles, SceneHook, SceneChaos, SceneFridge, SceneIdea, SceneProduct, SceneMenu, SceneCook, SceneShop, SceneHappy, SceneCTA} from './Scenes';

const MAP: Record<string, React.FC<{start: number}>> = {
  hook: SceneHook, chaos: SceneChaos, fridge: SceneFridge, idea: SceneIdea, product: SceneProduct,
  menu: SceneMenu, cook: SceneCook, shop: SceneShop, happy: SceneHappy, cta: SceneCTA,
};
const OUT = 6; // frames de sobreposição (whip)

const Whip: React.FC<{len: number; first: boolean; last: boolean; children: React.ReactNode}> = ({len, first, last, children}) => {
  const f = useCurrentFrame();
  const inX = first ? 0 : interpolate(f, [0, 8], [1080, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const outX = last ? 0 : interpolate(f, [len - OUT, len], [0, -1080], {extrapolateLeft: 'clamp', easing: Easing.in(Easing.cubic)});
  const x = inX + outX;
  const blur = Math.min(18, Math.abs(x) / 40);
  return (
    <AbsoluteFill style={{transform: `translateX(${x}px) skewX(${-x / 120}deg)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
      {children}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{text: string; len: number}> = ({text, len}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 5, 9], [0.85, 1.06, 1], {extrapolateRight: 'clamp'});
  const o = interpolate(f, [0, 3, len - 3, len], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const parts = text.split('*');
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1500, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{
        transform: `scale(${k})`, opacity: o, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 76,
        lineHeight: 1.12, color: '#fff', WebkitTextStroke: '14px #111', paintOrder: 'stroke fill', letterSpacing: 0, wordSpacing: 14,
        textShadow: '0 8px 0 rgba(0,0,0,0.25)',
      }}>
        {parts.map((p, i) => (i % 2 ? <span key={i} style={{color: YELLOW}}>{p}</span> : <span key={i}>{p}</span>))}
      </div>
    </div>
  );
};

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const scenes = TL.scenes;
  return (
    <AbsoluteFill style={{background: BG}}>
      <style>{`@font-face{font-family:'InterDisplay';font-weight:900;src:url(${staticFile('InterDisplay-Black.otf')})}
@font-face{font-family:'InterDisplay';font-weight:800;src:url(${staticFile('InterDisplay-ExtraBold.otf')})}`}</style>
      <AbsoluteFill><svg width={1080} height={1920}><Doodles f={f} /></svg></AbsoluteFill>
      {scenes.map((s, i) => {
        const from = sec(s.start);
        const last = i === scenes.length - 1;
        const len = sec(s.end) - from + (last ? 0 : OUT);
        const Comp = MAP[s.id];
        return (
          <Sequence key={s.id} from={from} durationInFrames={len}>
            <Whip len={len} first={i === 0} last={last}>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920">
                <g transform="translate(81 40) scale(0.85)"><Comp start={s.start} /></g>
              </svg>
            </Whip>
          </Sequence>
        );
      })}
      {TL.captions.map((c, i) => {
        const from = sec(c.start);
        const len = sec(c.end) - from;
        return (
          <Sequence key={i} from={from} durationInFrames={len}>
            <Caption text={c.text} len={len} />
          </Sequence>
        );
      })}
      <Audio src={staticFile('sfx.wav')} />
    </AbsoluteFill>
  );
};
