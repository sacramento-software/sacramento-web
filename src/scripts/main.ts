// Punto de entrada del cliente: un solo bucle rAF que reparte frames a intro, faro y proyectos.
import './theme';
import './reveal';
import './quiz';
import { initIntro, introFrame, introCovering } from './intro';
import { heroFrame, resetBeamClock } from './lighthouse';
import { projectsFrame } from './projects';

// Al terminar la intro arranca la entrada del hero (CSS) y se reinicia el barrido del haz
initIntro(resetBeamClock);

function tick(now: number): void {
  requestAnimationFrame(tick);
  introFrame(now);
  if (!introCovering(now)) heroFrame(now);
  projectsFrame();
}
requestAnimationFrame(tick);
