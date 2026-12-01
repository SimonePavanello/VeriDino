import { registerRoot, Composition } from 'remotion';
import { Demo, DURATA } from './Demo.jsx';

const Root = () => (
  <Composition id="Demo" component={Demo} durationInFrames={DURATA} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
