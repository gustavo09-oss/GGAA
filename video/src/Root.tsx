import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import TL from './timeline.json';
export const Root: React.FC = () => (
  <Composition id="Anuncio" component={Main} durationInFrames={Math.round(TL.duration * 30)} fps={30} width={1080} height={1920} />
);
