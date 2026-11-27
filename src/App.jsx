import { useEffect, useLayoutEffect } from 'react';
import Nav from '@/components/Nav.jsx';
import InfoDialog from '@/components/InfoDialog.jsx';
import Smash from '@/sections/Smash.jsx';
import Chapa from '@/sections/Chapa.jsx';
import Manifesto from '@/sections/Manifesto.jsx';
import Menu from '@/sections/Menu.jsx';
import Faixa from '@/sections/Faixa.jsx';
import Craft from '@/sections/Craft.jsx';
import Delivery from '@/sections/Delivery.jsx';
import Faq from '@/sections/Faq.jsx';
import Closing from '@/sections/Closing.jsx';
import Footer from '@/sections/Footer.jsx';
import { iniciarLenis, irPara } from '@/motion/scroll.js';
import { revelar } from '@/motion/revela.js';

export default function App() {
  // Entrada da hero: começa escondida e anima logo em seguida.
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.add('carregando');
    const mostrar = () => html.classList.remove('carregando');
    // Não espera mais que meio segundo: em rede lenta a hero ficaria só com o céu.
    const limite = setTimeout(mostrar, 500);
    document.fonts.ready.then(() => setTimeout(mostrar, 30));
    return () => { clearTimeout(limite); mostrar(); };
  }, []);

  // Os efeitos dos filhos (inclusive o smash) rodam antes; o Lenis vem depois.
  useEffect(() => {
    const pararLenis = iniciarLenis();
    const pararRevela = revelar();

    const aoClicar = e => {
      if (e.defaultPrevented) return;
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      irPara(link.getAttribute('href'));
    };
    document.addEventListener('click', aoClicar);

    const links = [...document.querySelectorAll('.navigation a[href^="#"]')];
    const ativo = new IntersectionObserver(entradas => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        for (const link of links) {
          const atual = link.getAttribute('href') === `#${entrada.target.id}`;
          link.classList.toggle('active', atual);
          if (atual) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
        }
      }
    }, { rootMargin: '-15% 0px -60% 0px' });
    links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean).forEach(s => ativo.observe(s));

    return () => { pararLenis(); pararRevela(); ativo.disconnect(); document.removeEventListener('click', aoClicar); };
  }, []);

  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Nav />
      <main>
        <Smash />
        <Chapa />
        <Manifesto />
        <Menu />
        <Faixa />
        <Craft />
        <Delivery />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <InfoDialog />
    </>
  );
}
