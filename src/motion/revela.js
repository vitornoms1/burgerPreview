// Entradas suaves das seções. Usa "translate" para não brigar com os transforms do layout.
import { reduzido } from './scroll.js';

const seletor = '.menu-heading, .product, .craft-heading, .craft-note, .anatomy-visual, .delivery-heading, .order-ticket, .delivery-step, .parcel-visual, .delivery-runner, .closing-copy, .combo-visual, .faq-item';

export function revelar() {
  if (reduzido || !('IntersectionObserver' in window)) return () => {};
  const observer = new IntersectionObserver(entradas => {
    entradas.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${i * 90}ms`;
      e.target.classList.add('revelado');
      observer.unobserve(e.target);
      setTimeout(() => { e.target.classList.remove('revela', 'revelado'); e.target.style.transitionDelay = ''; }, 1200 + i * 90);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll(seletor).forEach(el => { el.classList.add('revela'); observer.observe(el); });
  return () => observer.disconnect();
}
