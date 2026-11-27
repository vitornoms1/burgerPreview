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
  // Cada letra vira uma caixa própria, com folga para o contorno.
  const folga = Math.ceil(fv * 0.06);
  letras.forEach((l, i) => { l.caixa = Math.ceil(larguras[i] * fv) + folga * 2; });
  const folgaM = Math.ceil(fm * 0.1);
  const caixaM = Math.ceil((ctx.measureText(MARTELO).width / 100) * fm) + folgaM * 2;
  return {
    largura, altura, mobile, chapa, fv, fm, letras, capV, capM, folga, folgaM, caixaM,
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

    const faiscas = criarFaiscas(canvas.current, { cores: ['#fffcef', '#fffcef', '#ffd34c', '#0739bf'], gota: '#e0a100', dpr: m.mobile ? 1.25 : 2 });
    faiscas.medir();
    const noImpacto = (quantidade, forca) => faiscas.emitir({ x: m.largura / 2, y: m.chapa, espalha: m.largura * 0.28, quantidade, forca });

    const ctx = gsap.context(() => {
      const contador = palco.current.querySelector('.smash-tempo');
      const letras = gsap.utils.toArray('.vitima');
      const martelo = palco.current.querySelector('.martelo');
      const bloco = palco.current.querySelector('.smash-bloco');
      // Só os elementos que somem recebem estilo: mudar uma variável na hero recalculava tudo.
      const saem = hero.querySelectorAll('.header, .headline, .burger, .order-wrap, .delivery-signature, .checkerboard');
      const meio = m.largura / 2;
      // Só transform e opacity: o desenho das letras é feito uma vez e depois apenas esticado.
      const massa = { sx: 1, sy: 1, abre: 0 };
      const achatar = () => letras.forEach((l, i) => {
        l.style.transform = `translate3d(${(m.letras[i].centro - meio) * massa.abre}px,0,0) scale(${massa.sx},${massa.sy})`;
      });
      const golpe = { y: m.repouso };
      const bater = () => { martelo.style.transform = `translate3d(0,${golpe.y - m.capM - m.folgaM}px,0)`; };
      const faixa = { s: 0 };
      const cobrir = () => { bloco.style.transform = `scaleY(${faixa.s})`; };
      const saida = { v: 0 };
      const sair = () => saem.forEach(el => {
        el.style.translate = `0 ${saida.v * m.altura * 0.45}px`;
        el.style.opacity = 1 - saida.v;
      });
      achatar(); bater(); cobrir();
      // No celular a palavra já ocupa quase tudo: espalha menos para não cortar.
      const [e1, d1, e2, d2] = m.mobile ? [1.04, 0.04, 1.08, 0.08] : [1.22, 0.22, 1.42, 0.42];

      let anterior = 0;
      let chiado = 0;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: trilho.current,
          start: () => `top top+=${topo}`,
          end: () => `+=${window.innerHeight * telas}`,
          // No celular, um pequeno atraso suaviza os saltos do toque.
          scrub: m.mobile ? 0.25 : true,
          invalidateOnRefresh: true
        },
        onUpdate: () => {
            // Desenha pela linha do tempo inteira: num salto de volta ao topo, o aviso de cada tween se perde.
            sair(); bater(); achatar(); cobrir();
            const self = tl.scrollTrigger;
            if (!self) return;
            const p = tl.progress();
            if (self.direction > 0 && anterior < 0.34 && p >= 0.34) {
              noImpacto(m.mobile ? 36 : 260, 1);
              gsap.fromTo(palco.current, { y: 7 }, { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.3)' });
              gsap.fromTo('.martelo-quique', { y: -10 }, { y: 0, duration: 0.35, ease: 'bounce.out' });
            } else if (!m.mobile && p > 0.34 && p < 0.7 && performance.now() - chiado > 120) {
              chiado = performance.now();
              noImpacto(4, 0.45);
            }
            anterior = p;
        }
      });

      tl.to(saida, { v: 1, duration: 0.15, ease: 'power1.in' }, 0)
        .fromTo('.smash-cena', { autoAlpha: 0, y: m.altura * 0.12 }, { autoAlpha: 1, y: 0, duration: 0.09 }, 0.07)
        .to(golpe, { y: m.armado, duration: 0.15, ease: 'power2.out' }, 0.1)
        .to(golpe, { y: m.apoiado, duration: 0.09, ease: 'power4.in' }, 0.25)
        .to(massa, { sy: 0.3, sx: e1, abre: d1, duration: 0.05, ease: 'power2.in' }, 0.29)
        .to(massa, { sy: 0.24, sx: e2, abre: d2, duration: 0.3, ease: 'power1.out' }, 0.34)
        .to(golpe, { y: m.chapa - m.capV * 0.24, duration: 0.3, ease: 'power1.out' }, 0.34)
        .to(faixa, { s: 28 / (m.altura + 40), duration: 0.07 }, 0.56)
        .to(faixa, { s: 1, duration: 0.35, ease: 'power2.inOut' }, 0.63);

      const relogio = { s: 0 };
      tl.to(relogio, {
        s: 90, duration: 0.48,
        onUpdate: () => {
          const s = Math.round(relogio.s);
          const texto = `NA CHAPA · ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} · 230 °C`;
          if (contador.textContent !== texto) contador.textContent = texto;
        }
      }, 0.34);
      tl.fromTo('.smash-tempo', { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.15);
      tl.set({}, {}, 1);
    }, trilho);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      faiscas.destruir();
      hero.querySelectorAll('[style]').forEach(el => { el.style.translate = ''; el.style.opacity = ''; });
    };
  }, [m]);

  return (
    <div className="smash-trilho" ref={trilho}>
      <div className="smash-fixo" ref={fixo}>
        <Hero>
          {!reduzido && (
            <div className="smash-palco" ref={palco} style={m ? { height: m.altura } : undefined} aria-hidden="true">
              {m && (
                <div className="smash-cena" key={`${m.largura}x${m.altura}`}>
                  <div className="smash-linha" style={{ top: m.chapa }} />
                  {m.letras.map((l, i) => (
                    <div className="vitima" key={i} style={{ left: l.centro - l.caixa / 2, top: m.chapa - m.capV - m.folga, transformOrigin: `50% ${m.capV + m.folga}px` }}>
                      <svg width={l.caixa} height={m.capV + m.folga * 2}>
                        <text x={l.caixa / 2} y={m.capV + m.folga} fontSize={m.fv} textAnchor="middle">{l.letra}</text>
                      </svg>
                    </div>
                  ))}
                  <div className="smash-bloco" style={{ height: m.altura + 40, transformOrigin: `50% ${m.chapa + 20}px` }} />
                  <div className="martelo-quique" style={{ left: (m.largura - m.caixaM) / 2 }}>
                    <div className="martelo">
                      <svg width={m.caixaM} height={m.capM + m.folgaM * 2}>
                        <text x={m.caixaM / 2} y={m.capM + m.folgaM} fontSize={m.fm} textAnchor="middle">{MARTELO}</text>
                      </svg>
                    </div>
                  </div>
                  <div className="smash-tempo" style={{ top: m.chapa + (m.mobile ? 32 : 40) }}>NA CHAPA · 00:00 · 230 °C</div>
                </div>
              )}
              <canvas ref={canvas} />
            </div>
          )}
        </Hero>
      </div>
    </div>
  );
}
