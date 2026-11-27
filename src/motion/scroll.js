import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;
const travas = new Set();

const aplicarTravas = () => {
  const travado = travas.size > 0;
  document.documentElement.style.overflow = travado ? 'hidden' : '';
  if (lenis) travado ? lenis.stop() : lenis.start();
};

export function travar(motivo, ligado) {
  ligado ? travas.add(motivo) : travas.delete(motivo);
  aplicarTravas();
}

export function iniciarLenis() {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (reduzido || window.matchMedia('(pointer: coarse)').matches) return () => {};
  lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  const tick = tempo => lenis.raf(tempo * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  aplicarTravas();
  document.fonts.ready.then(() => { ScrollTrigger.refresh(); lenis?.resize(); });
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

export function irPara(seletor) {
  const alvo = document.querySelector(seletor);
  if (!alvo) return;
  if (lenis) lenis.scrollTo(alvo, { force: true });
  else alvo.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
  alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
}

export { gsap, ScrollTrigger };
