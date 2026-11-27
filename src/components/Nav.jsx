import { useEffect, useRef, useState } from 'react';
import { irPara, travar } from '@/motion/scroll.js';

const itens = [['#chapa', 'A chapa'], ['#cardapio', 'Cardápio'], ['#nosso-jeito', 'Nosso jeito'], ['#entrega', 'Entrega'], ['#duvidas', 'Dúvidas']];

export default function Nav() {
  const [aberto, setAberto] = useState(false);
  const [barra, setBarra] = useState({ visivel: false, tema: 'azul' });
  const botao = useRef(null);
  const menu = useRef(null);
  const quemAbriu = useRef(null);

  // Some ao descer, volta ao subir e pega a cor da seção que está atrás.
  useEffect(() => {
    let antes = window.scrollY;
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const y = window.scrollY;
      const trilho = document.querySelector('.smash-trilho');
      const passouHero = y > (trilho?.offsetHeight ?? window.innerHeight) - 80;
      const subindo = y < antes;
      const mexeu = Math.abs(y - antes) > 2;
      const tema = passouHero && [...document.querySelectorAll('[data-tema]')].find(s => {
        const r = s.getBoundingClientRect();
        return r.top <= 40 && r.bottom > 40;
      })?.dataset.tema || 'azul';
      setBarra(b => {
        const visivel = passouHero && (mexeu ? subindo : b.visivel);
        return b.visivel === visivel && b.tema === tema ? b : { visivel, tema };
      });
      if (mexeu) antes = y;
    };
    const aoRolar = () => { quadro ||= requestAnimationFrame(medir); };
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => { cancelAnimationFrame(quadro); window.removeEventListener('scroll', aoRolar); };
  }, []);

  // O botão de três riscos da hero (celular) abre o mesmo menu.
  useEffect(() => {
    const aoClicar = e => {
      const alvo = e.target.closest('.nav-toggle');
      if (alvo) { quemAbriu.current = alvo; setAberto(true); }
    };
    document.addEventListener('click', aoClicar);
    return () => document.removeEventListener('click', aoClicar);
  }, []);

  useEffect(() => {
    travar('menu', aberto);
    document.querySelector('.nav-toggle')?.setAttribute('aria-expanded', String(aberto));
    const resto = document.querySelectorAll('#root > main, #root > footer');
    resto.forEach(el => { el.inert = aberto; });
    if (!aberto) return;
    botao.current.focus();
    const esc = e => e.key === 'Escape' && fechar();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [aberto]);

  const fechar = () => {
    setAberto(false);
    requestAnimationFrame(() => quemAbriu.current?.focus({ preventScroll: true }));
  };
  const ir = seletor => e => {
    e.preventDefault();
    setAberto(false);
    travar('menu', false);
    requestAnimationFrame(() => irPara(seletor));
  };

  return (
    <>
      <div className={`barra tema-${barra.tema}${barra.visivel || aberto ? ' visivel' : ''}${aberto ? ' aberta' : ''}`} inert={!(barra.visivel || aberto)}>
        <a className="barra-marca" href="#inicio" onClick={ir('#inicio')}>CAIXA QUENTE <span>SMASH</span></a>
        <button ref={botao} aria-expanded={aberto} aria-controls="menu-cheio"
          onClick={e => { if (aberto) fechar(); else { quemAbriu.current = e.currentTarget; setAberto(true); } }}>
          {aberto ? 'FECHAR' : 'MENU'}
        </button>
      </div>
      <nav className={`menu-cheio${aberto ? ' aberto' : ''}`} id="menu-cheio" ref={menu} aria-label="Menu completo" inert={!aberto}>
        <ol>
          {itens.map(([href, nome], i) => (
            <li key={href} style={{ '--i': i }}><a href={href} onClick={ir(href)}><small>{String(i + 1).padStart(2, '0')}</small>{nome}</a></li>
          ))}
        </ol>
        <p>Smash feito na chapa. Chega quente na sua porta.</p>
        <div><button data-panel="lojas">LOJAS</button><a href="#cardapio" onClick={ir('#cardapio')}>PEDIR MEU SMASH</a></div>
      </nav>
    </>
  );
}
