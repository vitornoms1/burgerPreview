import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Hero from './Hero.jsx';
import { gsap, reduzido, ScrollTrigger } from '@/motion/scroll.js';
import { criarFaiscas } from '@/motion/faiscas.js';

const VITIMA = 'FOME';
const MARTELO = 'SMASH';

// Mede as letras na fonte real, para a espátula encostar exatamente no topo delas.
function medir(largura, altura) {
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '100px Anton';
  const cap = ctx.measureText('H').actualBoundingBoxAscent / 100;
  const larguras = [...VITIMA].map(l => ctx.measureText(l).width / 100);
  const total = larguras.reduce((a, b) => a + b, 0);
  const mobile = largura < 700;

  const fv = Math.min((largura * (mobile ? 0.84 : 0.62)) / total, (altura * 0.34) / cap);
  const fm = Math.min((largura * (mobile ? 0.8 : 0.4)) / (ctx.measureText(MARTELO).width / 100), (altura * 0.2) / cap);
  let x = (largura - total * fv) / 2;
  const letras = larguras.map((w, i) => {
    const centro = x + (w * fv) / 2;
    x += w * fv;
    return { letra: VITIMA[i], centro };
  });
  const chapa = Math.round(altura * 0.66);
  const capV = cap * fv;
  const capM = cap * fm;
  return {
    largura, altura, mobile, chapa, fv, fm, letras, capV,
    repouso: chapa + capM * 0.25,
    armado: Math.max(capM + 24, chapa - capV - altura * 0.09),
    apoiado: chapa - capV * 0.3
  };
}

export default function Smash() {
  const trilho = useRef(null);
  const fixo = useRef(null);
  const palco = useRef(null);
  const canvas = useRef(null);
  const [m, setM] = useState(null);

  useEffect(() => {
    if (reduzido) return;
    let espera;
    let vivo = true;
    let ultima = '';
    const recalcular = () => {
      const hero = trilho.current.querySelector('.hero');
      const altura = Math.min(window.innerHeight, hero.offsetHeight);
      // Ignora a barra do navegador do celular aparecendo e sumindo.
      const [w, h] = ultima.split('x').map(Number);
      if (w === hero.offsetWidth && Math.abs(h - altura) < 90) return;
      ultima = `${hero.offsetWidth}x${altura}`;
      setM(medir(hero.offsetWidth, altura));
    };
    const aoRedimensionar = () => { clearTimeout(espera); espera = setTimeout(recalcular, 200); };
    document.fonts.load('100px Anton').then(() => vivo && recalcular());
    window.addEventListener('resize', aoRedimensionar);
    return () => { vivo = false; clearTimeout(espera); window.removeEventListener('resize', aoRedimensionar); };
  }, []);

  useLayoutEffect(() => {
    if (!m) return;
    const hero = trilho.current.querySelector('.hero');
    const telas = m.mobile ? 1.1 : 1.3; // quanto se rola, em alturas de tela
    // Sticky no lugar de "pin": o React continua dono do DOM.
    const topo = Math.min(0, window.innerHeight - hero.offsetHeight);
    fixo.current.style.top = `${topo}px`;
    trilho.current.style.height = `${hero.offsetHeight + window.innerHeight * telas}px`;

    const faiscas = criarFaiscas(canvas.current, { cores: ['#fffcef', '#fffcef', '#ffd34c', '#0739bf'], gota: '#e0a100' });
    faiscas.medir();
    const noImpacto = (quantidade, forca) => faiscas.emitir({ x: m.largura / 2, y: m.chapa, espalha: m.largura * 0.28, quantidade, forca });

    const ctx = gsap.context(() => {
      const contador = palco.current.querySelector('.smash-tempo');
      const letras = gsap.utils.toArray('.vitima');
      const meio = m.largura / 2;
      // As letras são achatadas escrevendo o transform direto: o GSAP erra a origem em SVG.
      const massa = { sx: 1, sy: 1, abre: 0 };
      const achatar = () => letras.forEach((l, i) => {
        l.setAttribute('transform', `translate(${(m.letras[i].centro - meio) * massa.abre} 0) scale(${massa.sx} ${massa.sy})`);
      });
      achatar();
      // No celular a palavra já ocupa quase tudo: espalha menos para não cortar.
      const [e1, d1, e2, d2] = m.mobile ? [1.04, 0.04, 1.08, 0.08] : [1.22, 0.22, 1.42, 0.42];
      gsap.set('.martelo', { attr: { y: m.repouso } });
      gsap.set('.smash-bloco', { attr: { y: m.chapa, height: 0 } });

      let anterior = 0;
      let chiado = 0;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: trilho.current,
          start: () => `top top+=${topo}`,
          end: () => `+=${window.innerHeight * telas}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const p = tl.progress();
            if (self.direction > 0 && anterior < 0.34 && p >= 0.34) {
              noImpacto(m.mobile ? 110 : 260, 1);
              gsap.fromTo(palco.current, { y: 7 }, { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.3)' });
              gsap.fromTo('.martelo-quique', { y: -10 }, { y: 0, duration: 0.35, ease: 'bounce.out' });
            } else if (p > 0.34 && p < 0.7 && performance.now() - chiado > 120) {
              chiado = performance.now();
              noImpacto(4, 0.45);
            }
            anterior = p;
          }
        }
      });

      tl.to(hero, { '--sai': 1, duration: 0.15, ease: 'power1.in' }, 0)
        .fromTo('.smash-svg', { autoAlpha: 0, y: m.altura * 0.12 }, { autoAlpha: 1, y: 0, duration: 0.09 }, 0.07)
        .to('.martelo', { attr: { y: m.armado }, duration: 0.15, ease: 'power2.out' }, 0.1)
        .to('.martelo', { attr: { y: m.apoiado }, duration: 0.09, ease: 'power4.in' }, 0.25)
        .to(massa, { sy: 0.3, sx: e1, abre: d1, duration: 0.05, ease: 'power2.in', onUpdate: achatar }, 0.29)
        .to(massa, { sy: 0.24, sx: e2, abre: d2, duration: 0.3, ease: 'power1.out', onUpdate: achatar }, 0.34)
        .to('.martelo', { attr: { y: m.chapa - m.capV * 0.24 }, duration: 0.3, ease: 'power1.out' }, 0.34)
        .to('.smash-bloco', { attr: { y: m.chapa - 14, height: 28 }, duration: 0.07 }, 0.56)
        .to('.smash-bloco', { attr: { y: -20, height: m.altura + 40 }, duration: 0.35, ease: 'power2.inOut' }, 0.63);

      const relogio = { s: 0 };
      tl.to(relogio, {
        s: 90, duration: 0.48,
        onUpdate: () => {
          const s = Math.round(relogio.s);
          contador.textContent = `NA CHAPA · ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} · 230 °C`;
        }
      }, 0.34);
      tl.fromTo('.smash-tempo', { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.15);
      tl.set({}, {}, 1);
    }, trilho);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => { ctx.revert(); faiscas.destruir(); };
  }, [m]);

  return (
    <div className="smash-trilho" ref={trilho}>
      <div className="smash-fixo" ref={fixo}>
        <Hero>
          {!reduzido && (
            <div className="smash-palco" ref={palco} style={m ? { height: m.altura } : undefined} aria-hidden="true">
              {m && (
                <svg key={`${m.largura}x${m.altura}`} className="smash-svg" width={m.largura} height={m.altura} viewBox={`0 0 ${m.largura} ${m.altura}`}>
                  <rect x={m.largura * 0.04} y={m.chapa} width={m.largura * 0.92} height="9" rx="4" fill="#0739bf" />
                  {m.letras.map((l, i) => (
                    // O grupo de fora leva a origem para a base da letra; o de dentro achata.
                    <g transform={`translate(${l.centro} ${m.chapa})`} key={i}>
                      <g className="vitima">
                        <text fontSize={m.fv} textAnchor="middle">{l.letra}</text>
                      </g>
                    </g>
                  ))}
                  <rect className="smash-bloco" x="-10" width={m.largura + 20} y={m.chapa} height="0" fill="#ffd34c" />
                  <g className="martelo-quique">
                    <text className="martelo" x={m.largura / 2} y={m.repouso} fontSize={m.fm} textAnchor="middle">{MARTELO}</text>
                  </g>
                  <text className="smash-tempo" x={m.largura / 2} y={m.chapa + (m.mobile ? 44 : 52)} textAnchor="middle">NA CHAPA · 00:00 · 230 °C</text>
                </svg>
              )}
              <canvas ref={canvas} />
            </div>
          )}
        </Hero>
      </div>
    </div>
  );
}
